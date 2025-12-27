
const GITHUB_CLIENT_ID = import.meta.env.VITE_GITHUB_CLIENT_ID;
const Landing = () => {

    const loginWithGithub = () =>{
        window.location.href= `https://github.com/login/oauth/authorize?client_id=${GITHUB_CLIENT_ID}&scope=repo`
    }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid grid-cols-2 gap-8 items-center">
          <div className="text-left">
            <h1 className="text-5xl font-bold tracking-tight text-white mb-4">Contri<span className="text-indigo-500">Hub</span></h1>
            <p className="text-gray-400 text-lg mb-6">Discover open-source projects, contribute directly, and track your GitHub growth.</p>

            <div className="flex items-center gap-4">
              <button onClick={loginWithGithub} className="px-6 py-3 rounded bg-indigo-500 hover:bg-indigo-600 text-white font-semibold shadow-lg">Sign in with GitHub</button>
              <a href="/repositories" className="px-4 py-3 rounded bg-gray-800 text-gray-200">Browse Repositories</a>
            </div>

            <div className="mt-8 flex gap-6 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <span className="text-indigo-400 font-bold">{/* placeholder */}⭐</span>
                <div>
                  <div className="font-semibold">{/* repo count will show in navbar */}Open Source</div>
                  <div className="text-xs text-gray-400">Contributions welcome</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-indigo-400 font-bold">👥</span>
                <div>
                  <div className="font-semibold">Visitors</div>
                  <div className="text-xs text-gray-400">Join the community</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-tr from-gray-900 to-gray-800 rounded-lg p-8 text-gray-200">
            <h3 className="font-semibold mb-2">How it works</h3>
            <ol className="list-decimal list-inside text-sm text-gray-400 space-y-2">
              <li>Find repositories filtered by language and difficulty.</li>
              <li>Edit code in the browser and push contributions.</li>
              <li>Create PRs automatically if direct push is not allowed.</li>
            </ol>
          </div>
        </div>
        
        {/* Start Section */}
        <div className="mt-12 bg-gray-900 rounded-lg p-8">
          <h2 className="text-2xl text-white font-semibold mb-3">Get started</h2>
          <p className="text-gray-400 mb-4">Pick a repository, open the in-browser editor, make a small change and push — ContriHub will create a PR if necessary.</p>
          <div className="flex gap-3">
            <a href="/repositories" className="bg-indigo-500 px-4 py-2 rounded text-white">Start Contributing</a>
            <a href="#faq" className="bg-gray-800 px-4 py-2 rounded text-gray-200">Read FAQ</a>
          </div>
        </div>

        {/* FAQ Section */}
        <div id="faq" className="mt-12 grid grid-cols-2 gap-6">
          <div className="bg-gray-900 p-6 rounded">
            <h3 className="font-semibold text-white mb-2">FAQ</h3>
            <div className="text-gray-400 text-sm space-y-3">
              <div>
                <div className="font-medium">How do I sign in?</div>
                <div>Click "Sign in with GitHub" and authorize the app.</div>
              </div>
              <div>
                <div className="font-medium">How are contributions recorded?</div>
                <div>Contributions are recorded when you push from the editor — we persist a record and link PRs when created.</div>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 p-6 rounded">
            <h3 className="font-semibold text-white mb-2">Footer</h3>
            <div className="text-gray-400 text-sm">Built with ❤️ — ContriHub. <br/> <a href="#" className="text-indigo-400">Privacy</a> • <a href="#" className="text-indigo-400">Terms</a></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Landing
