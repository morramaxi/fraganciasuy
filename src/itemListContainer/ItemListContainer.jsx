import React, { useEffect, useState } from "react";
import { Collapse, Container } from "react-bootstrap";
import LoaderComponent from "../loader/LoaderComponent";
import { useParams } from "react-router-dom";
import ItemList from "./ItemList";
import { db } from "../service/firebase";
import PageNotFound from "../error/PageNotFound";
import products from "../mock/products.json";
import { addDoc, collection, getDocs, query, where } from "firebase/firestore";

const ItemListContainer = () => {
  const perfumes = products.perfumes;
  const { type } = useParams();
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(false);
  const productList = products.perfumes;
  const cargarProductos = async () => {
    const prodCollection = type
      ? query(collection(db, "items"), where("category", "==", type))
      : collection(db, "items");
    try {
      setLoading(true);
      const res = await getDocs(prodCollection);
      const list = res.docs.map((doc) => {
        return {
          id: doc.id,
          ...doc.data(),
        };
      });
      setProductos(list);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, [type]);

  if (!productos) {
    return <PageNotFound />;
  } else {
    return loading ? <LoaderComponent /> : <ItemList productos={productos} />;
  }
};
export default ItemListContainer;
