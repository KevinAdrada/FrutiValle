
// Footer.jsx 
// pie de pagina (componente estático)

function Footer() {

  return (
    <footer className="footer">
      <p>
        FrutiValle  · ADSO
      </p>
      <p>
        Kevin Santiago Adrada Montilla - 3223899
      </p>
      <p className="footer__apis">
        Datos de prueba:{' '}
        <a href="https://fakestoreapi.com/products" target="_blank" rel="noreferrer">
          FakeStoreAPI, 
        </a>{' '}
        <a href="https://dummyjson.com/products?limit=24" target="_blank" rel="noreferrer">
          DummyJSON 
        </a>
         {' '}y{' '}
        <a href="https://dummyjson.com/products/category/groceries" target="_blank" rel="noreferrer">
          DummyJSON - categorias
        </a>
      </p>
    </footer>
  );
}

export default Footer;
