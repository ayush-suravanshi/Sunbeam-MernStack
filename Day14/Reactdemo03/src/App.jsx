import { useState } from 'react'
 import Counter  from './Components/Counter.jsx'
import CountryList from './Components/Countrylist.jsx'
import BookCard from './Components/BookCard.jsx' 
import BookList from './Components/Booklist.jsx'
import Login from './Components/Login.jsx'
function App() {


  return <div className='container'>
<h1>Hello React</h1>
 <Counter/>
 <br/><hr/><br/>
  <CountryList/>
  <hr></hr>
  {/* <BookCard id={1} title="XYZ" author="ABC" category="Fiction" price={100.0}/> */}

<BookList/>
<hr></hr>
<Login/>
   </div>
}
export default App
