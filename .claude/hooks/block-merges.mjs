// Stops Claude merging pull requests or pushing to main. Charlie does that on
// GitHub. Merging to main deploys the live site.
//
// This catches the normal ways of merging. It isn't a complete lock.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const MAIN = /^(main|master)$/;

function block(what) {
  console.error(
    `Blocked: ${what}. Charlie merges pull requests and updates main. ` +
      "Open a pull request, share the link and stop there.",
  );
  process.exit(2);
}

function currentBranch(dir) {
  try {
    return execFileSync("git", ["-C", dir, "branch", "--show-current"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return "";
  }
}

function checkPushes(command, cwd) {
  let dir = cwd;
  let branch; // set when the command itself switches branch
  for (const part of command.split(/&&|\|\||[;|\n]/)) {
    const words = (part.match(/"[^"]*"|'[^']*'|\S+/g) ?? [])
      .map((w) => w.replace(/^[("'`]+|[)"'`]+$/g, ""))
      .filter((w) => w && !/[<>]/.test(w));

    if (words[0] === "cd" && words[1]) dir = resolve(dir, words[1]);

    const git = words.findIndex((w) => /(^|\/)git$/.test(w));
    if (git < 0) continue;
    const rest = words.slice(git + 1);
    let repo = dir;
    while (rest[0]?.startsWith("-")) {
      const flag = rest.shift();
      if (flag === "-C") repo = resolve(dir, rest.shift() ?? ".");
      else if (flag === "-c") rest.shift();
    }
    const action = rest.shift();
    const names = rest.filter((w) => !w.startsWith("-"));

    if ((action === "checkout" || action === "switch") && !rest.includes("--")) {
      branch = names[0] ?? branch;
    }
    if (action !== "push") continue;

    if (rest.some((w) => /^--(all|branches|mirror)$/.test(w))) {
      block("this pushes every branch, including main");
    }
    const refs = names.slice(1); // names[0] is the remote
    const targets = (refs.length ? refs : ["HEAD"]).map((ref) => {
      const target = ref.replace(/^\+/, "").split(":").pop();
      return target === "HEAD" ? (branch ?? currentBranch(repo)) : target;
    });
    if (targets.some((t) => MAIN.test(t.replace(/^refs\/heads\//, "")))) {
      block("this pushes to main");
    }
  }
}

function checkCommand(command, cwd) {
  const text = command.replace(/\\\n/g, " ");

  if (/\bgh\s+pr\s+merge\b/.test(text)) block("this merges a pull request");
  if (/\/pulls\/[^/\s]+\/(merge|ccr\/auto_merge)\b/.test(text)) {
    block("this merges a pull request");
  }
  if (/mergePullRequest|enablePullRequestAutoMerge|enqueuePullRequest|mergeBranch/.test(text)) {
    block("this merges through the GitHub API");
  }

  const callsApi = /\bgh\s+api\b|api\.github\.com/.test(text);
  const writes =
    /(-X|--method|--request)[\s=]*["']?(POST|PUT|PATCH|DELETE)|\s(-f|-F|-d|--field|--raw-field|--input|--data\S*)\b/i.test(text);
  if (callsApi && writes) {
    if (/repos\/[^/\s]+\/[^/\s]+\/merges\b/.test(text)) {
      block("this merges a branch");
    }
    if (/git\/refs\/heads\/(main|master)\b/.test(text)) {
      block("this changes main");
    }
    if (/\/contents\//.test(text) && !/branch["']?\s*[=:]\s*["']?(?!main\b|master\b)[\w$]/.test(text)) {
      block("this commits a file to main");
    }
  }

  checkPushes(text, cwd);
}

let call;
try {
  call = JSON.parse(readFileSync(0, "utf8"));
} catch {
  block("the merge check couldn't read this call");
}

const { tool_name: tool = "", tool_input: input = {} } = call;
const cwd = call.cwd ?? process.cwd();

if (tool === "Bash") {
  checkCommand(input.command ?? "", cwd);
} else if (/merge_pull_request|enable_pr_auto_merge|enable_auto_merge/.test(tool)) {
  block("this merges a pull request");
} else if (
  /(push_files|create_or_update_file|delete_file)$/.test(tool) &&
  "repo" in input &&
  MAIN.test(input.branch ?? "main")
) {
  block("this commits to main");
}
