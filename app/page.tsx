import Link from "next/link";
import Image from "next/image";


export default function Home() {
  return (
    <div className="bg-zinc-50 dark:bg-black">
      <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-6 py-24 sm:py-32">
        <div className="flex items-center gap-4">
          <Image
            src="/charlie.jpg"
            alt="Charlie Allen"
            width={64}
            height={64}
            className="h-16 w-16 rounded-full object-cover ring-1 ring-zinc-200 dark:ring-zinc-800"
            priority
          />
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-500">
            Charlie Allen
          </p>
        </div>

        <h1 className="mt-8 text-4xl font-semibold leading-[1.1] tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl md:text-6xl">
          AI systems that hold up with real use.
        </h1>

        <p className="mt-8 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          I'm an engineer who builds and runs AI tools for organisations where mistakes matter.
          I've worked on Alexa AI at Amazon & cybersecurity + platform engineering at Darktrace.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-7 py-3 text-base font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Start a conversation
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center justify-center rounded-full px-7 py-3 text-base font-medium text-zinc-700 transition-colors hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
          >
            Read my story →
          </Link>
        </div>
      </div>
    </div>
  );
}
