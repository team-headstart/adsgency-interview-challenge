import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 to-black">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center justify-center space-y-8 text-center">
          <Image
            src="/adsgency-logo.png"
            alt="Adsgency AI Logo"
            width={180}
            height={180}
            priority
          />

          <div className="max-w-2xl">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Adsgency AI Interview Challenge
            </h1>
            <p className="mt-4 text-lg text-zinc-400">
              Build a minimal version of an AI-powered ad platform: generate ad
              copy/images, and prepare to publish.
            </p>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-16 space-y-8">
          <section className="overflow-hidden rounded-2xl bg-white/[0.05] shadow-xl ring-1 ring-white/[0.1]">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-white">
                Product Brief
              </h2>
              <p className="mt-2 text-md text-zinc-300">
                Create an AI-powered platform that generates ad images, writes
                ad copy in multiple languages, and publishes across platforms
                with one click. Target users are marketers, business owners, and
                agencies.
              </p>
            </div>
          </section>

          <section className="rounded-2xl bg-zinc-900 p-6 ring-1 ring-white/[0.1]">
            <h3 className="text-lg font-semibold text-white">Your Tasks</h3>
            <ol className="mt-4 list-decimal space-y-4 pl-5 text-zinc-300">
              <li>
                <span className="font-semibold">Create API endpoints to:</span>
                <ul className="mt-2 list-disc space-y-2 pl-5">
                  <li>Generate ad copy and images</li>
                  <li>Publish ads to platforms</li>
                  <li>Get ad performance metrics</li>
                </ul>
              </li>
              <li>
                <span className="font-semibold">UI Implementation:</span>
                <ul className="mt-2 list-disc space-y-2 pl-5">
                  <li>
                    Design an intuitive ad generation form with platform
                    selection
                  </li>
                  <li>Create a streamlined publishing workflow</li>
                  <li>
                    Build a comprehensive dashboard showing:
                    <ul className="mt-2 list-[circle] space-y-2 pl-5">
                      <li>Ad performance metrics across platforms</li>
                      <li>Language distribution analytics</li>
                      <li>Generation success rates</li>
                      <li>Publishing status tracking</li>
                    </ul>
                  </li>
                </ul>
              </li>
              <li>
                <span className="font-semibold">Technical Requirements:</span>
                <ul className="mt-2 list-disc space-y-2 pl-5">
                  <li>Implement type-safe API contracts using TypeScript</li>
                  <li>Ensure responsive design for all screen sizes</li>
                  <li>Follow accessibility best practices</li>
                  <li>Optimize performance with proper loading states</li>
                </ul>
              </li>
            </ol>
          </section>

          <section className="rounded-2xl bg-white/[0.05] p-6 ring-1 ring-white/[0.1]">
            <h3 className="text-lg font-semibold text-white">Where to Work</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-zinc-300">
              <li>
                <code>src/app/api/ads/generate/route.ts</code> – implement POST
              </li>
              <li>
                <code>src/app/api/ads/publish/route.ts</code> – implement POST
              </li>
              <li>
                <code>src/app/api/dashboard/route.ts</code> – implement GET
              </li>
              <li>
                <code>src/lib/types.ts</code> – define your request/response
                types
              </li>
              <li>
                Create your own services in <code>src/services/*</code>
              </li>
            </ul>
          </section>

          {/* TODO: Build UI components and wire them to your APIs. */}
        </div>
      </div>
    </div>
  );
}
