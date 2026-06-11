import React, { use, useEffect, useState } from "react";
import { data, useParams } from "react-router-dom";
import LoaderComponent from "../loader/LoaderComponent";
import ItemDetail from "./ItemDetail";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../service/firebase";
import InvalidProduct from "./InvalidProduct";

const ItemDetailContainer = () => {
  const [perfume, setPerfume] = useState(null);
  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  const cargarProducto = async () => {
    try {
      setLoading(true);
      const docRef = doc(db, "items", id);
      const res = await getDoc(docRef);
      if (res.data()) {
        setPerfume({ id: res.id, ...res.data() });
      } else {
        setPerfume(null);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    cargarProducto();
  }, [id]);
  if (loading) {
    return <LoaderComponent />;
  } else if (!loading && !perfume) {
    return <InvalidProduct />;
  } else if (!loading && perfume) {
    return <ItemDetail perfume={perfume} />;
  }
};

export default ItemDetailContainer;
