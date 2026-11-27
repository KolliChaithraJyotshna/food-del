import React, { useCallback, useEffect, useState } from "react";
import "./List.css";
import axios from "axios";
import { toast } from "react-toastify";

const List = ({ url, adminToken }) => {
  const [list, setList] = useState([]);
  const fetchList = useCallback(async () => { try { const response = await axios.get(`${url}/api/food/list`); if (response.data.success) setList(response.data.data); } catch (error) { toast.error(error.response?.data?.message || "Unable to load food list."); } }, [url]);
  useEffect(() => { fetchList(); }, [fetchList]);
  const removeFood = async (foodId) => { if (!window.confirm("Remove this item from the menu?")) return; try { const response = await axios.post(`${url}/api/food/remove`, { id: foodId }, { headers: { "x-admin-token": adminToken } }); if (response.data.success) { toast.success(response.data.message); fetchList(); } } catch (error) { toast.error(error.response?.data?.message || "Unable to remove item."); } };
  return <div className="list add flex-col"><p>All Foods List ({list.length})</p><div className="list-table"><div className="list-table-format title"><b>Image</b><b>Name</b><b>Category</b><b>Price</b><b>Action</b></div>{list.map((item) => <div key={item._id} className="list-table-format"><img src={`${url}/images/${item.image}`} alt={item.name} /><p>{item.name}</p><p>{item.category}</p><p>${Number(item.price).toFixed(2)}</p><button type="button" onClick={() => removeFood(item._id)}>Remove</button></div>)}{list.length === 0 && <p>No menu items found.</p>}</div></div>;
};
export default List;
