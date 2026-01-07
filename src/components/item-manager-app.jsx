import "./item-manager-app.css";

import { useMemo, useRef, useState } from "react";

import deleteLogo from "../assets/delete.svg";
import stationaryLogo from "../assets/ink_pen.svg";
import kitchenwareLogo from "../assets/flatware.svg";
import applianceLogo from "../assets/electrical_services.svg";

function ItemManager() {
  /*
   * !!! IMPORTANT !!!
   * - You MUST use the given states and refs in your code.
   * - You MAY add additional state, refs, and variables if needed.
   */

  const [items, setItems] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

  // You must use this ref for the item name input
  const itemName = useRef(null);

  // Additional states for form
  const [category, setCategory] = useState(""); // no default category
  const [price, setPrice] = useState("");

  // Keep incremental ID
  const [nextId, setNextId] = useState(1);

  const categories = ["Stationary", "Kitchenware", "Appliance"];

  // case-insensitive duplicate check helper
  const nameSet = useMemo(() => {
    return new Set(items.map((it) => String(it.name).toLowerCase()));
  }, [items]);

  function getCategoryIcon(cat) {
    if (cat === "Stationary") return stationaryLogo;
    if (cat === "Kitchenware") return kitchenwareLogo;
    if (cat === "Appliance") return applianceLogo;
    return "";
  }

  function validateInput() {
    const rawName = itemName.current ? itemName.current.value : "";
    const trimmedName = rawName.trim();

    if (trimmedName === "") return "Item name must not be empty";
    if (nameSet.has(trimmedName.toLowerCase())) return "Item must not be duplicated";
    if (!categories.includes(category)) return "Please select a category";

    const numericPrice = Number(price);
    if (Number.isNaN(numericPrice) || numericPrice < 0) return "Price must not be less than 0";

    return "";
  }

  function handleAddItem() {
    const msg = validateInput();
    if (msg) {
      setErrorMsg(msg);
      return;
    }

    const newItemName = itemName.current.value.trim();

    const newItem = {
      id: nextId,
      name: newItemName,
      category,
      price: Number(price),
    };

    setItems((prev) => [...prev, newItem]);
    setNextId((prev) => prev + 1);

    // reset form + clear error
    itemName.current.value = "";
    setCategory("");
    setPrice("");
    setErrorMsg("");

    // focus back to name input (nice UX)
    itemName.current.focus();
  }

  function handleDelete(id) {
    setItems((prev) => prev.filter((it) => it.id !== id));
    setErrorMsg(""); // optional: clear error when deleting
  }

  return (
    <>
      <div id="h1">Item Management</div>

      <div id="data-area">
        <table id="item-table" className="item-table">
          <thead>
            <tr>
              <th id="col-item-id">ID</th>
              <th id="col-item-name">Name</th>
              <th id="col-item-category">Category</th>
              <th id="col-item-price">Price</th>
              <th id="col-item-action">Action</th>
            </tr>
          </thead>

          <tbody>
            {/* All items must be listed here (above the form row). */}
            {items.map((it) => (
              <tr key={it.id}>
                <td>{it.id}</td>
                <td>{it.name}</td>
                <td>
                  <img src={getCategoryIcon(it.category)} alt={it.category} />
                </td>
                <td>{it.price}</td>
                <td>
                  <img
                    src={deleteLogo}
                    alt="delete"
                    style={{ cursor: "pointer" }}
                    onClick={() => handleDelete(it.id)}
                  />
                </td>
              </tr>
            ))}

            {/* Input form must be the LAST row in this table. */}
            <tr>
              <td>Auto</td>

              <td>
                <input ref={itemName} type="text" placeholder="Item name" />
              </td>

              <td>
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="">Select category</option>
                  <option value="Stationary">Stationary</option>
                  <option value="Kitchenware">Kitchenware</option>
                  <option value="Appliance">Appliance</option>
                </select>
              </td>

              <td>
                <input
                  type="number"
                  placeholder="0"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </td>

              <td>
                <button type="button" onClick={handleAddItem}>
                  Add Item
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div id="error-message">{errorMsg}</div>
    </>
  );
}

export default ItemManager;
