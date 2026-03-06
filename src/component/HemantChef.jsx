import React, { useState } from "react";
import { askHemantChef } from "../utils/askHemantChef";

const HemantChef = () => {
  const [recipeMessage, setRecipeMessage] = useState("");
  const [recipe, setRecipe] = useState("");
  const [loading, setLoading] = useState(false);

  const handleInputChange = (event) => setRecipeMessage(event.target.value);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    const res_recipe = await askHemantChef(recipeMessage);
    setRecipe(res_recipe);
    setRecipeMessage("");
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-800 via-zinc-950 to-black">
      <header className="mb-12 text-center">
        <h1 className="text-6xl font-chef font-bold bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 bg-clip-text text-transparent drop-shadow-sm">
          Hemant The Master Chef
        </h1>
      </header>
      <main className="w-full max-w-3xl bg-zinc-900/40 backdrop-blur-xl border border-zinc-800 p-8 rounded-[2rem] shadow-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <input
              type="text"
              value={recipeMessage}
              onChange={handleInputChange}
              placeholder="What should we cook today?"
              className="w-full bg-black/40 border border-zinc-700 rounded-2xl px-6 py-4 text-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all placeholder:text-zinc-600 shadow-inner"
            />
          </div>
          <button
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-orange-600 to-rose-600 hover:from-orange-500 hover:to-rose-500 text-white font-bold text-lg rounded-2xl shadow-lg transition-all transform active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? "Chef is preparing..." : "Consult the Chef"}
          </button>
        </form>
        {recipe && (
          <div className="mt-10 p-8 bg-black/20 rounded-3xl border border-zinc-800/50 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="prose prose-invert max-w-none font-light leading-relaxed text-zinc-300">
              <pre className="whitespace-pre-wrap font-sans text-lg italic">
                {recipe}
              </pre>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default HemantChef;
