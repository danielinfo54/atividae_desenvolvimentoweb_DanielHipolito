function CartaoPerfil() {
  return (
    <div className="container my-4">
      <div className="card shadow" style={{ maxWidth: '400px', margin: 'auto' }}>
        <div className="card-body text-center">
          <h5 className="card-title">
            Bem-vindo(a)
          </h5>

          <p className="card-text">
            Olá! A vida é feita de sonhos, desafios e oportunidades. Aqui, você encontrará inspiração para acreditar no seu potencial, valorizar suas conquistas e continuar caminhando em direção aos seus objetivos
             Esse programa foi desenvolvido
            com React e Bootstrap.
          </p>

          <button className="btn btn-primary">
            Começar minha jornada
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartaoPerfil;