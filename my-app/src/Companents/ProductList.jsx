import React, { useState, useEffect} from "react";
import {db} from "../FireBasseConfig.js";
import { collection, getDocs } from "firebase/firestore";

const ProductList = ({addToCard}) => {
    const [products, setProducts] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        const FetchProducts = async () => {
            try {
                const querySnapshot = await getDocs(collection(db, "Keyboards"));
                const productsData = querySnapshot.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data(),
                }));
                setProducts(productsData);
            } catch (error) {
                console.error("Error fetching products: ", error);
            }
        }
        FetchProducts();
    }, []);

    const handleSearchChange = (event) => {
        setSearchQuery(event.target.value.toLowerCase());
    };

    const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery));

    return (
        <div className="product-list">
            <h1>Keyboard List</h1>
            <input type="text" placeholder="Search..." value={searchQuery} onChange={handleSearchChange} className="input-s" />
            <div className="cards">
                {filteredProducts.map((product) => (
                    <div className="card">
                        <div className="card-detail">
                            <p key={product.id} className="card-p1">
                            <img src={product.img} alt={product.name} className="card-img"/>
                                <h2 className="card-h2">{product.name}</h2>
                                <p className="card-p">{product.disciption}</p>
                                <p className="card-p">Price: ${product.price}</p>
                                <button onClick={() => addToCard(product)} className="card-btn">Add to Cart</button>
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ProductList;