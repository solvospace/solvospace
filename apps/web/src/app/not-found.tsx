"use client";

import appConfig from "@/configs/app.config";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function NotFound() {
    const router = useRouter();

    return (
        <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[var(--main-bg-color)] px-6 py-24 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
            <div className="relative z-10 mx-auto max-w-lg text-center">
                <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                    We couldn't find this resource
                </h1>

                <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                    It may have been moved, renamed, or is temporarily unavailable. Let&apos;s get you back to familiar
                    ground.
                </p>

                <div className="mt-3 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <Link
                        href="/"
                        className="inline-flex w-full items-center justify-center rounded-[var(--border-radius)] bg-slate-900 border border-slate-900 p-[6px_12px] text-sm font-medium text-white shadow-sm transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:w-auto dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
                    >
                        Return home
                    </Link>

                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="hover:cursor-pointer inline-flex w-full items-center justify-center rounded-[var(--border-radius)] border bg-white p-[6px_12px] text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:w-auto dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                        Go back
                    </button>
                </div>

                <div className="mt-6 border-t border-slate-200 pt-6 dark:border-slate-800">
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Expecting to see something here? Let us know at{" "}
                        <a
                            href="mailto:hello@abc.com?subject=Missing%20Resource%20(404)"
                            className="font-medium text-indigo-600 underline decoration-indigo-600/30 underline-offset-4 transition hover:text-indigo-500 hover:decoration-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
                        >
                            {appConfig.mailId}
                        </a>
                    </p>
                </div>
            </div>
        </main>
    );
}
