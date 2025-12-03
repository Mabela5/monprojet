import { useState } from "react"
import { Checkbox } from "./composants/froms/checkbox"
import { Input } from "./composants/froms/input"
import { ProductRow } from "./composants/Products/ProductRow"
import { ProduitCategorieRow } from "./composants/Products/ProduitCategorieRow"
const PRODUCTS = [  
    {category: "Fruits", price: "$1", stocked: true, name: "Apple"},  
    {category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit"},  
    {category: "Fruits", price: "$2", stocked: false, name: "Passionfruit"},  
    {category: "Vegetables", price: "$2", stocked: true, name: "Spinach"},  
    {category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin"},  
    {category: "Vegetables", price: "$1", stocked: true, name: "Peas"}  
]


function App() {
  // noms camelCase
  const [showOnly, setShowOnly] = useState(false)
  const [searchText, setSearchText] = useState("")

  const filteredProducts = PRODUCTS.filter((product) => {
    if (showOnly && !product.stocked) return false
    if (searchText && !product.name.toLowerCase().includes(searchText.toLowerCase())) return false
    return true
  })

  return (
    <div className="container my-3">
      <SearchBar 
        showOnly={showOnly}
        setShowOnly={setShowOnly}
        searchText={searchText}
        setSearchText={setSearchText}
      />
      <ProductTable products={filteredProducts}/>
    </div>
  )
}

function SearchBar({ showOnly, setShowOnly, searchText, setSearchText }) {
  return (
    <>
      <div className="mb-3">
        {/* Si Input envoie l'event : onChange={(e) => setSearchText(e.target.value)} */}
        <Input
          value={searchText}
          onChange={setSearchText}
          placeholder="Rechercher..."
        />

        {/* Si Checkbox envoie l'event : onChange={(e) => setShowOnly(e.target.checked)} */}
        <Checkbox
          id="stocked"
          checked={showOnly}
          onChange={setShowOnly}
          label="N'affiche que les produits en Stock"
        />
      </div>
    </>
  )
}

function ProductTable({products})
{  

  const rows = []

  let lastCategory = null

  for(let product of products){
    if(product.category !== lastCategory){
      rows.push(
        <ProduitCategorieRow 
          key={product.category}
          name={product.category}
        />
      )
    }
    lastCategory = product.category
    rows.push(
      <ProductRow 
        key={product.name}
        product={product}
      />
    )

  }
  return<table className="table">
    <thead>
      <tr>
        <th>Nom</th>
        <th>Prix</th>
      </tr>
    </thead>
    <tbody>
      {rows}
    </tbody>
  </table> 
}


export default App
