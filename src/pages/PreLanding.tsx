import { useNavigate } from "react-router-dom";

const PreLanding = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    // Redirect immediately to the offer page
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header simples */}
      <header className="w-full py-4 px-4 bg-white border-b border-gray-100">
        <div className="max-w-md mx-auto">
          <span className="text-xl sm:text-2xl font-bold text-primary">
            Max Runner
          </span>
        </div>
      </header>

      {/* Conteúdo central */}
      <main className="flex-1 flex items-center justify-center px-6 py-8">
        <div className="max-w-md w-full text-center space-y-8">
          {/* Título */}
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Antes de continuar…
          </h1>

          {/* Texto de apoio */}
          <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
            Estamos liberando o acesso para pessoas realmente interessadas no produto.
          </p>

          {/* Botão de ação */}
          <button
            onClick={handleClick}
            className="w-full max-w-xs mx-auto block bg-primary hover:bg-primary/90 text-white font-bold text-lg sm:text-xl py-5 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 active:scale-[0.98] touch-manipulation"
          >
            Sou uma pessoa real
          </button>
        </div>
      </main>
    </div>
  );
};

export default PreLanding;
