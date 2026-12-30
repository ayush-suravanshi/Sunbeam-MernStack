import Product from './Component/Product';
import Counter from './Component/Counter';

function App() {
  return<>
  <main className="container">
      <h1 className="text-danger">Hello, React!</h1>
      <p className="text-primary">This is my second react application.</p>
      <hr/>
      <Product id={1} name="iPhone 17" price={120000.0}>
        <div>Best Seller</div>
        <div>Sale</div>
      </Product>
      <Product id={2} name="Mac Book Pro" price={230000.0}>
        <div>~~~~~~~~~~~~~~</div>
      </Product>
      <hr/>
      <Counter/>
      <hr/>
    </main>
  </>
}

export default App
