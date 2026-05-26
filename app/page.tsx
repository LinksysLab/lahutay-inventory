"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function Home() {
  const productsByType = {
    Shirt: [
      "Gabay Shirt",
      "Dark Flame Shirt",
      "Red Flame Shirt",
      "Dilaw Shirt",
      "Meta Shirt",
      "Rainbow Flame Shirt",
      "Marilag Shirt",
      "Lakambini Shirt",
      "Marilag Shirt - Croptop",
      "Lakambini Shirt - Croptop",
      "Amihan Shirt",
    ],

    Singlet: [
      "White Flame Singlet - Classic",
      "White Flame Singlet - Racerback",

      "Orange Flame Singlet - Classic",
      "Orange Flame Singlet - Racerback",

      "Blue Flame Singlet - Classic",
      "Blue Flame Singlet - Racerback",

      "Dark Flame Singlet - Classic",
      "Dark Flame Singlet - Racerback",

      "Red Flame Singlet - Classic",
      "Red Flame Singlet - Racerback",

      "Gabay Singlet",

      "Dilaw Singlet",

      "Amihan Singlet",

      "Meta Singlet",

      "Miami Vice White - Classic",
      "Miami Vice White - Racerback",

      "Miami Vice Black - Classic",
      "Miami Vice Black - Racerback",

      "Classic White - Classic",
      "Classic White - Racerback",

      "Classic Black - Classic",
      "Classic Black - Racerback",

      "Rainbow Flame Singlet",
    ],
  };
  const productImages: Record<string, string> = {
    "Gabay Shirt": "/products/gabay-shirt.jpg",

    "White Flame Singlet - Classic":
      "/products/white-flame-singlet-classic.jpg",

    "White Flame Singlet - Racerback":
      "/products/white-flame-singlet-racerback.jpg",

    "Orange Flame Singlet - Classic":
      "/products/orange-flame-singlet-classic.jpg",

    "Orange Flame Singlet - Racerback":
      "/products/orange-flame-singlet-racerback.jpg",

    "Blue Flame Singlet - Classic": "/products/blue-flame-singlet-classic.jpg",

    "Blue Flame Singlet - Racerback":
      "/products/blue-flame-singlet-racerback.jpg",

    "Dark Flame Singlet - Classic": "/products/dark-flame-singlet-classic.jpg",

    "Dark Flame Singlet - Racerback":
      "/products/dark-flame-singlet-racerback.jpg",

    "Dark Flame Shirt": "/products/dark-flame-shirt.jpg",

    "Red Flame Singlet - Classic": "/products/red-flame-singlet-classic.jpg",

    "Red Flame Singlet - Racerback":
      "/products/red-flame-singlet-racerback.jpg",

    "Red Flame Shirt": "/products/red-flame-shirt.jpg",

    "Gabay Singlet": "/products/gabay-singlet.jpg",

    "Dilaw Singlet": "/products/dilaw-singlet.jpg",

    "Dilaw Shirt": "/products/dilaw-shirt.jpg",

    "Marilag Shirt - Croptop": "/products/marilag-shirt-croptop.jpg",

    "Lakambini Shirt - Croptop": "/products/lakambini-shirt-croptop.jpg",

    "Marilag Shirt": "/products/marilag-shirt.jpg",

    "Lakambini Shirt": "/products/lakambini-shirt.jpg",

    "Meta Singlet": "/products/meta-singlet.jpg",

    "Meta Shirt": "/products/meta-shirt.jpg",

    "Miami Vice White - Classic":
      "/products/miami-vice-white-singlet-classic.jpg",

    "Miami Vice White - Racerback":
      "/products/miami-vice-white-singlet-racerback.jpg",

    "Miami Vice Black - Classic":
      "/products/miami-vice-black-singlet-classic.jpg",

    "Miami Vice Black - Racerback":
      "/products/miami-vice-black-singlet-racerback.jpg",

    "Classic White - Classic": "/products/classic-white-singlet-classic.jpg",

    "Classic White - Racerback":
      "/products/classic-white-singlet-racerback.jpg",

    "Classic Black - Classic": "/products/classic-black-singlet-classic.jpg",

    "Classic Black - Racerback":
      "/products/classic-black-singlet-racerback.jpg",

    "Rainbow Flame Singlet": "/products/rainbow-flame-singlet.jpg",

    "Rainbow Flame Shirt": "/products/rainbow-flame-shirt.jpg",

    "Amihan Shirt": "/products/amihan-shirt.jpg",

    "Amihan Singlet": "/products/amihan-singlet.jpg",
  };
  const lahutayMap: Record<string, string> = {
    // Lahutay 1
    "Orange Flame Singlet - Classic": "Lahutay 1",
    "Orange Flame Singlet - Racerback": "Lahutay 1",
    "White Flame Singlet - Classic": "Lahutay 1",
    "White Flame Singlet - Racerback": "Lahutay 1",

    // Lahutay 2
    "Blue Flame Singlet - Classic": "Lahutay 2",
    "Blue Flame Singlet - Racerback": "Lahutay 2",
    "Dark Flame Shirt": "Lahutay 2",

    // Lahutay 3
    "Red Flame Shirt": "Lahutay 3",
    "Classic Black - Racerback": "Lahutay 3",
    "Classic Black - Classic": "Lahutay 3",
    "Classic White - Racerback": "Lahutay 3",
    "Classic White - Classic": "Lahutay 3",
    "Miami Vice Black - Racerback": "Lahutay 3",
    "Miami Vice Black - Classic": "Lahutay 3",
    "Miami Vice White - Racerback": "Lahutay 3",
    "Miami Vice White - Classic": "Lahutay 3",

    // Lahutay 4
    "Dark Flame Singlet - Racerback": "Lahutay 4",
    "Dark Flame Singlet - Classic": "Lahutay 4",
    "Dilaw Shirt": "Lahutay 4",
    "Meta Shirt": "Lahutay 4",
    "Red Flame Singlet - Racerback": "Lahutay 4",
    "Red Flame Singlet - Classic": "Lahutay 4",

    // Lahutay 5
    "Gabay Shirt": "Lahutay 5",

    // Lahutay 6
    "Gabay Singlet": "Lahutay 6",
    "Meta Singlet": "Lahutay 6",
    "Dilaw Singlet": "Lahutay 6",

    // Lahutay 7
    "Lakambini Shirt": "Lahutay 7",
    "Marilag Shirt": "Lahutay 7",
    "Lakambini Shirt - Croptop": "Lahutay 7",
    "Marilag Shirt - Croptop": "Lahutay 7",

    // Lahutay 8
    "Amihan Shirt": "Lahutay 8",
    "Amihan Singlet": "Lahutay 8",

    // Lahutay 12
    "Rainbow Flame Shirt": "Lahutay 12",
    "Rainbow Flame Singlet": "Lahutay 12",
  };
  const [type, setType] = useState("");
  const [name, setName] = useState("");
  const [size, setSize] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);

  const [inventoryStatus, setInventoryStatus] = useState("");

  const [paymentStatus, setPaymentStatus] = useState("");

  const [paymentMode, setPaymentMode] = useState("");
  const [customerName, setCustomerName] = useState("");

  const [remarks, setRemarks] = useState("");

  const [preorder, setPreorder] = useState(false);

  const [productionStatus, setProductionStatus] = useState("");

  const [products, setProducts] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("");
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [detailsType, setDetailsType] = useState("");

  const [activeAnalyticsTab, setActiveAnalyticsTab] = useState("design");
  const [analyticsType, setAnalyticsType] = useState("");
  const [showHistoryModal, setShowHistoryModal] = useState(false);

  const [historyLogs, setHistoryLogs] = useState<any[]>([]);
  const [historyPage, setHistoryPage] = useState(0);
  useEffect(() => {
    if (showHistoryModal) {
      fetchHistory();
    }
  }, [historyPage, showHistoryModal]);
  const [historyCount, setHistoryCount] = useState(0);
  const HISTORY_PAGE_SIZE = 20;

  const availableCount = products.filter(
    (p) => p.inventory_status === "Available",
  ).length;

  const reservedCount = products.filter(
    (p) => p.inventory_status === "Reserved",
  ).length;

  const soldCount = products.filter(
    (p) => p.inventory_status === "Sold",
  ).length;

  const soldProducts = products.filter((p) => p.inventory_status === "Sold");

  const soldByDesign = soldProducts.reduce(
    (acc: Record<string, number>, product) => {
      acc[product.name] = (acc[product.name] || 0) + 1;
      return acc;
    },
    {},
  );

  const soldBySize = soldProducts.reduce(
    (acc: Record<string, Record<string, number>>, product) => {
      if (!acc[product.name]) {
        acc[product.name] = {};
      }

      acc[product.name][product.size] =
        (acc[product.name][product.size] || 0) + 1;

      return acc;
    },
    {},
  );
  const preorderCount = products.filter((p) => p.preorder === true).length;
  const unpaidCount = products.filter(
    (p) => p.payment_status === "Unpaid",
  ).length;

  const availableProducts = products.filter(
    (p) => p.inventory_status === "Available",
  );

  const availableByDesign = availableProducts.reduce(
    (acc: Record<string, number>, product) => {
      if (!acc[product.name]) {
        acc[product.name] = 0;
      }

      acc[product.name] += 1;

      return acc;
    },
    {},
  );

  const availableBySize = availableProducts.reduce(
    (acc: Record<string, Record<string, number>>, product) => {
      if (!acc[product.name]) {
        acc[product.name] = {};
      }

      acc[product.name][product.size] =
        (acc[product.name][product.size] || 0) + 1;

      return acc;
    },
    {},
  );

  const reservedProducts = products.filter(
    (p) => p.inventory_status === "Reserved",
  );

  const reservedByDesign = reservedProducts.reduce(
    (acc: Record<string, number>, product) => {
      acc[product.name] = (acc[product.name] || 0) + 1;
      return acc;
    },
    {},
  );

  const reservedByCustomer = reservedProducts.reduce(
    (acc: Record<string, number>, product) => {
      const customer = product.customer_name || "Unknown";

      acc[customer] = (acc[customer] || 0) + 1;

      return acc;
    },
    {},
  );

  const inventoryChartData = [
    {
      name: "Available",
      value: availableCount,
    },

    {
      name: "Reserved",
      value: reservedCount,
    },

    {
      name: "Sold",
      value: soldCount,
    },
  ];

  const paymentChartData = [
    {
      name: "Unpaid",
      value: unpaidCount,
    },

    {
      name: "Downpayment",
      value: products.filter((p) => p.payment_status === "Downpayment").length,
    },

    {
      name: "Fully Paid",
      value: products.filter((p) => p.payment_status === "Fully Paid").length,
    },
  ];
  const inventoryColors = ["#22c55e", "#facc15", "#ef4444"];

  const paymentColors = ["#f87171", "#fb923c", "#16a34a"];
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    if (activeFilter === "Available")
      return matchesSearch && product.inventory_status === "Available";

    if (activeFilter === "Reserved")
      return matchesSearch && product.inventory_status === "Reserved";

    if (activeFilter === "Sold")
      return matchesSearch && product.inventory_status === "Sold";

    if (activeFilter === "Preorder")
      return matchesSearch && product.preorder === true;

    if (activeFilter === "Unpaid")
      return matchesSearch && product.payment_status === "Unpaid";

    return matchesSearch;
  });

  async function fetchProducts() {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.log(error);
      return;
    }

    setProducts(data);
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  async function addProduct() {
    let imageUrl = "";

    if (imageFile) {
      const fileName = `${Date.now()}-${imageFile.name}`;

      const { error: uploadError } = await supabase.storage
        .from("product-images")
        .upload(fileName, imageFile);

      if (uploadError) {
        alert("Image upload failed");

        console.log(uploadError);

        return;
      }

      const {
        data: { publicUrl },
      } = supabase.storage.from("product-images").getPublicUrl(fileName);

      imageUrl = publicUrl;
    }
    const { error } = await supabase.from("products").insert([
      {
        type,
        name,
        size,
        image_url: imageUrl,
        customer_name: customerName,
        remarks: remarks,
        inventory_status: inventoryStatus,
        payment_status: paymentStatus,
        payment_mode: paymentMode,
        preorder: preorder,
        production_status: productionStatus,
      },
    ]);

    if (error) {
      alert("Error adding product");
      console.log(error);
      return;
    }

    alert("Product added successfully");

    setType("");
    setName("");
    setSize("");
    setInventoryStatus("Available");
    setPaymentStatus("");
    setPaymentMode("");
    setPreorder(false);
    setProductionStatus("");
    fetchProducts();
  }

  async function deleteProduct(id: string) {
    const { error } = await supabase.from("products").delete().eq("id", id);

    if (error) {
      alert("Error deleting product");
      console.log(error);
      return;
    }

    fetchProducts();
  }

  async function fetchHistory() {
    const from = historyPage * HISTORY_PAGE_SIZE;
    const to = from + HISTORY_PAGE_SIZE - 1;

    const { data, count, error } = await supabase
      .from("inventory_history")
      .select("*", { count: "exact" })
      .order("created_at", { ascending: false })
      .range(from, to);

    if (error) {
      console.log(error);
      return;
    }

    setHistoryLogs(data || []);
    setHistoryCount(count || 0);
  }
  async function updateProduct(product: any) {
    const { data: originalProduct } = await supabase
      .from("products")
      .select("*")
      .eq("id", product.id)
      .single();

    if (!originalProduct) {
      alert("Could not retrieve original product");
      return;
    }
    if (originalProduct.name !== product.name) {
      await addHistoryEntry(
        product.id,
        originalProduct.name,
        "Product Name",
        originalProduct.name,
        product.name,
      );
    }

    if (originalProduct.size !== product.size) {
      await addHistoryEntry(
        product.id,
        product.name,
        "Size",
        originalProduct.size || "",
        product.size || "",
      );
    }

    if (originalProduct.inventory_status !== product.inventory_status) {
      await addHistoryEntry(
        product.id,
        product.name,
        "Inventory Status",
        originalProduct.inventory_status || "",
        product.inventory_status || "",
      );
    }

    if (originalProduct.customer_name !== product.customer_name) {
      await addHistoryEntry(
        product.id,
        product.name,
        "Customer Name",
        originalProduct.customer_name || "",
        product.customer_name || "",
      );
    }

    if (originalProduct.remarks !== product.remarks) {
      await addHistoryEntry(
        product.id,
        product.name,
        "Remarks",
        originalProduct.remarks || "",
        product.remarks || "",
      );
    }

    if (originalProduct.payment_status !== product.payment_status) {
      await addHistoryEntry(
        product.id,
        product.name,
        "Payment Status",
        originalProduct.payment_status || "",
        product.payment_status || "",
      );
    }

    if (originalProduct.payment_mode !== product.payment_mode) {
      await addHistoryEntry(
        product.id,
        product.name,
        "Payment Mode",
        originalProduct.payment_mode || "",
        product.payment_mode || "",
      );
    }

    if (originalProduct.production_status !== product.production_status) {
      await addHistoryEntry(
        product.id,
        product.name,
        "Production Status",
        originalProduct.production_status || "",
        product.production_status || "",
      );
    }

    if (originalProduct.preorder !== product.preorder) {
      await addHistoryEntry(
        product.id,
        product.name,
        "Preorder",
        originalProduct.preorder ? "Yes" : "No",
        product.preorder ? "Yes" : "No",
      );
    }
    const { error } = await supabase
      .from("products")
      .update({
        type: product.type,
        name: product.name,
        size: product.size,
        customer_name: product.customer_name,
        remarks: product.remarks,
        inventory_status: product.inventory_status,
        payment_status: product.payment_status,
        payment_mode: product.payment_mode,
        preorder: product.preorder,
        production_status: product.production_status,
      })
      .eq("id", product.id);

    if (error) {
      alert("Error updating product");
      console.log(error);
      return;
    }

    alert("Product updated");

    setEditingId(null);

    fetchProducts();
  }

  const addHistoryEntry = async (
    productId: number,
    productName: string,
    fieldName: string,
    oldValue: string,
    newValue: string,
  ) => {
    console.log("Adding history:", {
      productId,
      productName,
      fieldName,
      oldValue,
      newValue,
    });

    const { error } = await supabase.from("inventory_history").insert([
      {
        product_id: productId,
        product_name: productName,
        field_name: fieldName,
        old_value: oldValue,
        new_value: newValue,
      },
    ]);

    if (error) {
      console.log("History insert error:", error);
    } else {
      console.log("History successfully added");
    }
  };
  function getProductColor(name: string) {
    if (name.includes("White Flame")) return "bg-gray-200 text-black";

    if (name.includes("Orange Flame")) return "bg-orange-500 text-white";

    if (name.includes("Amihan"))
      return "bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 text-white";

    if (name.includes("Blue Flame")) return "bg-blue-500 text-white";

    if (name.includes("Dark Flame")) return "bg-gray-800 text-white";

    if (name.includes("Red Flame")) return "bg-red-500 text-white";

    if (name.includes("Rainbow Flame"))
      return "bg-gradient-to-r from-red-500 via-yellow-500 to-blue-500 text-white";

    if (name.includes("Miami Vice")) return "bg-pink-500 text-white";

    if (name.includes("Classic White")) return "bg-slate-200 text-black";

    if (name.includes("Classic Black")) return "bg-black text-white";

    if (name.includes("Dilaw")) return "bg-yellow-400 text-black";

    if (name.includes("Gabay")) return "bg-green-500 text-white";

    if (name.includes("Meta")) return "bg-purple-500 text-white";

    if (name.includes("Marilag")) return "bg-rose-400 text-white";

    if (name.includes("Lakambini")) return "bg-fuchsia-500 text-white";

    return "bg-gray-100 text-black";
  }

  function getStatusColor(status: string) {
    if (status === "Available") return "bg-green-500 text-white";

    if (status === "Reserved") return "bg-yellow-400 text-black";

    if (status === "Sold") return "bg-red-500 text-white";

    return "bg-gray-200 text-black";
  }

  function getPaymentColor(status: string) {
    if (status === "Unpaid") return "bg-red-300 text-black";
    if (status === "Downpayment") return "bg-orange-500 text-white";

    if (status === "Fully Paid") return "bg-green-600 text-white";

    return "bg-gray-200 text-black";
  }

  function getProductionColor(status: string) {
    if (status === "For Production") return "bg-gray-500 text-white";

    if (status === "In Production") return "bg-blue-500 text-white";

    if (status === "Ready for Pickup") return "bg-green-500 text-white";

    if (status === "Claimed") return "bg-purple-500 text-white";
    if (status === "On Hand") return "bg-emerald-500 text-white";

    return "bg-gray-200 text-black";
  }
  const totalPages = Math.ceil(historyCount / HISTORY_PAGE_SIZE);
  return (
    <main className="min-h-screen bg-slate-200 p-6 md:p-10">
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-800">
          Inventory Dashboard
        </h1>

        <p className="text-slate-500 mt-2 text-lg">
          Product inventory, preorder tracking, and payment management
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
        <div
          onClick={() => {
            setAnalyticsType("available");
            setActiveAnalyticsTab("design");
            setShowAnalyticsModal(true);
          }}
          className="bg-white shadow-md hover:shadow-lg transition-all duration-200 border border-slate-200 p-5 rounded-2xl cursor-pointer hover:bg-gray-100"
        >
          <h2 className="text-lg font-semibold text-slate-700">Available</h2>

          <p className="text-4xl font-bold mt-3 text-slate-800">
            {availableCount}
          </p>
        </div>

        <div className="bg-white shadow-md hover:shadow-lg transition-all duration-200 border border-slate-200 p-5 rounded-2xl cursor-pointer">
          <h2 className="text-lg font-semibold text-slate-700">Reserved</h2>

          <button
            onClick={(e) => {
              e.stopPropagation();

              setShowDetailsModal(true);
              setDetailsType("reserved");
            }}
            className="text-4xl font-bold mt-3 text-blue-600 hover:text-blue-800 transition"
          >
            {reservedCount}
          </button>
        </div>

        <div
          onClick={() => {
            setAnalyticsType("sold");
            setActiveAnalyticsTab("design");
            setShowAnalyticsModal(true);
          }}
          className="bg-white shadow-md hover:shadow-lg transition-all duration-200 border border-slate-200 p-5 rounded-2xl cursor-pointer hover:bg-gray-100"
        >
          <h2 className="text-lg font-semibold text-slate-700">Sold</h2>

          <p className="text-4xl font-bold mt-3 text-slate-800">{soldCount}</p>
        </div>

        <div className="bg-white shadow-md hover:shadow-lg transition-all duration-200 border border-slate-200 p-5 rounded-2xl">
          <h2 className="text-lg font-semibold text-slate-700">Unpaid</h2>

          <button
            onClick={() => {
              setDetailsType("unpaid");
              setShowDetailsModal(true);
            }}
            className="text-4xl font-bold mt-3 text-red-600 hover:text-red-800 transition"
          >
            {unpaidCount}
          </button>
        </div>

        <div className="bg-white shadow-md hover:shadow-lg transition-all duration-200 border border-slate-200 p-5 rounded-2xl">
          <h2 className="text-lg font-semibold text-slate-700">Preorder</h2>

          <button
            onClick={() => {
              setDetailsType("preorder");
              setShowDetailsModal(true);
            }}
            className="text-4xl font-bold mt-3 text-purple-600 hover:text-purple-800 transition"
          >
            {preorderCount}
          </button>
        </div>
      </div>
      <div className="bg-white shadow-md border border-slate-200 rounded-2xl p-6 flex flex-col gap-4 max-w-xl mb-10">
        <select
          className="border border-slate-300 bg-white text-slate-800 placeholder-slate-400 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setName("");
          }}
        >
          <option value="">Select Type</option>
          <option value="Shirt">Shirt</option>
          <option value="Singlet">Singlet</option>
        </select>
        <select
          className="border border-slate-300 bg-white text-slate-800 placeholder-slate-400 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={name}
          onChange={(e) => setName(e.target.value)}
        >
          <option value="">Select Product</option>

          {type &&
            productsByType[type as keyof typeof productsByType]?.map(
              (productName) => (
                <option key={productName} value={productName}>
                  {productName}
                </option>
              ),
            )}
        </select>

        {name && productImages[name] && (
          <div className="flex justify-center">
            <img
              src={productImages[name]}
              alt={name}
              className="w-48 rounded-2xl shadow-md"
            />
          </div>
        )}
        <select
          className="border border-slate-300 bg-white text-slate-800 placeholder-slate-400 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={size}
          onChange={(e) => setSize(e.target.value)}
        >
          <option value="">Select Size</option>

          <option value="2XS">2XS</option>

          <option value="XS">XS</option>

          <option value="S">S</option>

          <option value="M">M</option>

          <option value="L">L</option>

          <option value="XL">XL</option>

          <option value="2XL">2XL</option>
        </select>

        <input
          className="border border-slate-300 bg-white text-slate-800 placeholder-slate-400 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          type="text"
          placeholder="Customer Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
        />

        <textarea
          className="border border-slate-300 bg-white text-slate-800 placeholder-slate-400 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Remarks"
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
        />

        <select
          className="border border-slate-300 bg-white text-slate-800 placeholder-slate-400 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={inventoryStatus}
          onChange={(e) => setInventoryStatus(e.target.value)}
        >
          <option value="">Select Inventory Status</option>
          <option value="Reserved">Reserved</option>

          <option value="Sold">Sold</option>
        </select>

        <select
          className="border border-slate-300 bg-white text-slate-800 placeholder-slate-400 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={paymentStatus}
          onChange={(e) => setPaymentStatus(e.target.value)}
        >
          <option value="">Select Payment Status</option>
          <option value="Unpaid">Unpaid</option>

          <option value="Downpayment">Downpayment</option>

          <option value="Fully Paid">Fully Paid</option>
        </select>

        <select
          className="border border-slate-300 bg-white text-slate-800 placeholder-slate-400 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={paymentMode}
          onChange={(e) => setPaymentMode(e.target.value)}
        >
          <option value="">Select Payment Mode</option>

          <option value="Cash">Cash</option>

          <option value="GCash">GCash</option>

          <option value="Bank Transfer">Bank Transfer</option>
        </select>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={preorder}
            onChange={(e) => setPreorder(e.target.checked)}
          />
          Preorder Item
        </label>

        <select
          className="border border-slate-300 bg-white text-slate-800 placeholder-slate-400 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={productionStatus}
          onChange={(e) => setProductionStatus(e.target.value)}
        >
          <option value="">Select Production Status</option>

          <option value="For Production">For Production</option>

          <option value="In Production">In Production</option>

          <option value="Ready for Pickup">Ready for Pickup</option>

          <option value="Claimed">Claimed</option>
          <option value="On Hand">On Hand</option>
        </select>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            if (e.target.files?.[0]) {
              setImageFile(e.target.files[0]);
            }
          }}
          className="border border-slate-300 bg-white text-slate-800 p-3 rounded-xl"
        />
        <button
          onClick={addProduct}
          className="bg-slate-900 hover:bg-slate-700 transition-all text-white p-3 rounded-xl font-semibold shadow-sm"
        >
          Add Product
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-2xl font-bold text-slate-800 mb-5">
            Inventory Status
          </h2>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={inventoryChartData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label
                >
                  {inventoryChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={inventoryColors[index]} />
                  ))}
                </Pie>

                <Tooltip />

                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-2xl font-bold text-slate-800 mb-5">
            Payment Status
          </h2>

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentChartData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label
                >
                  {paymentChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={paymentColors[index]} />
                  ))}
                </Pie>

                <Tooltip />

                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <h2 className="text-3xl font-bold text-slate-800 mb-5 mt-8">
        Current Inventory
      </h2>
      <input
        type="text"
        placeholder="Search product..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="border border-slate-300 bg-white p-3 rounded-xl mb-4 w-full max-w-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        onClick={() => {
          setHistoryPage(0);
          setShowHistoryModal(true);
        }}
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl ml-2"
      >
        View History
      </button>

      <button
        onClick={() => setActiveFilter("")}
        className="bg-slate-300 hover:bg-slate-400 transition-all px-4 py-2 rounded-xl mb-4 ml-2 font-medium"
      >
        Clear Filter
      </button>
      <div className="overflow-x-auto rounded-2xl shadow-sm">
        <table className="w-full overflow-hidden rounded-2xl bg-white shadow-md border border-slate-200">
          <thead>
            <tr className="bg-slate-200 text-slate-800">
              <th className="border-b border-slate-200 p-4 text-slate-700">
                Type
              </th>
              <th className="border-b border-slate-200 p-4 text-slate-700">
                Image
              </th>
              <th className="border-b border-slate-200 p-4 text-slate-700">
                Name
              </th>
              <th className="border-b border-slate-200 p-4 text-slate-700">
                Size
              </th>
              <th className="border-b border-slate-200 p-4 text-slate-700">
                Customer
              </th>
              <th className="border-b border-slate-200 p-4 text-slate-700">
                Remarks
              </th>
              <th className="border-b border-slate-200 p-4 text-slate-700">
                Status
              </th>
              <th className="border-b border-slate-200 p-4 text-slate-700">
                Payment
              </th>
              <th className="border-b border-slate-200 p-4 text-slate-700">
                Mode
              </th>
              <th className="border-b border-slate-200 p-4 text-slate-700">
                Preorder
              </th>
              <th className="border-b border-slate-200 p-4 text-slate-700">
                Production
              </th>
              <th className="border-b border-slate-200 p-4 text-slate-700">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((product) => (
              <tr
                key={product.id}
                className={editingId === product.id ? "bg-blue-50" : ""}
              >
                <td className="border-b border-slate-200 p-4 text-slate-700">
                  {product.type}
                </td>
                <td className="border-b border-slate-200 p-4">
                  <img
                    src={
                      productImages[product.name] || "/products/no-image.jpg"
                    }
                    alt={product.name}
                    className="w-20 h-20 object-cover rounded-xl shadow-sm"
                  />
                </td>
                <td className="border-b border-slate-200 p-4 text-slate-700">
                  {editingId === product.id ? (
                    <select
                      value={product.name}
                      onChange={(e) => {
                        const updatedProducts = [...products];

                        const index = updatedProducts.findIndex(
                          (p) => p.id === product.id,
                        );

                        updatedProducts[index].name = e.target.value;

                        setProducts(updatedProducts);
                      }}
                      className="border p-2 rounded"
                    >
                      {productsByType[
                        product.type as keyof typeof productsByType
                      ]?.map((productName) => (
                        <option key={productName} value={productName}>
                          {productName}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold shadow-sm ${getProductColor(product.name)}`}
                    >
                      {product.name}
                    </span>
                  )}
                </td>

                <td className="border-b border-slate-200 p-4 text-slate-700">
                  {editingId === product.id ? (
                    <select
                      value={product.size}
                      onChange={(e) => {
                        const updatedProducts = [...products];

                        const index = updatedProducts.findIndex(
                          (p) => p.id === product.id,
                        );

                        updatedProducts[index].size = e.target.value;

                        setProducts(updatedProducts);
                      }}
                      className="border p-2 rounded"
                    >
                      <option value="2XS">2XS</option>
                      <option value="XS">XS</option>
                      <option value="S">S</option>
                      <option value="M">M</option>
                      <option value="L">L</option>
                      <option value="XL">XL</option>
                      <option value="2XL">2XL</option>
                    </select>
                  ) : (
                    product.size
                  )}
                </td>

                <td className="border-b border-slate-200 p-4 text-slate-700">
                  {editingId === product.id ? (
                    <input
                      type="text"
                      value={product.customer_name || ""}
                      onChange={(e) => {
                        const updatedProducts = [...products];

                        const index = updatedProducts.findIndex(
                          (p) => p.id === product.id,
                        );

                        updatedProducts[index].customer_name = e.target.value;

                        setProducts(updatedProducts);
                      }}
                      className="border p-2 rounded w-full"
                    />
                  ) : (
                    product.customer_name
                  )}
                </td>
                <td className="border-b border-slate-200 p-4 text-slate-700">
                  {editingId === product.id ? (
                    <textarea
                      value={product.remarks || ""}
                      onChange={(e) => {
                        const updatedProducts = [...products];

                        const index = updatedProducts.findIndex(
                          (p) => p.id === product.id,
                        );

                        updatedProducts[index].remarks = e.target.value;

                        setProducts(updatedProducts);
                      }}
                      className="border p-2 rounded w-full"
                      rows={2}
                    />
                  ) : (
                    product.remarks
                  )}
                </td>
                <td className="border-b border-slate-200 p-4 text-slate-700">
                  {editingId === product.id ? (
                    <select
                      value={product.inventory_status}
                      onChange={(e) => {
                        const updatedProducts = [...products];

                        const index = updatedProducts.findIndex(
                          (p) => p.id === product.id,
                        );

                        updatedProducts[index].inventory_status =
                          e.target.value;

                        setProducts(updatedProducts);
                      }}
                      className="border p-1"
                    >
                      <option value="Available">Available</option>

                      <option value="Reserved">Reserved</option>

                      <option value="Sold">Sold</option>
                    </select>
                  ) : (
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold shadow-sm ${getStatusColor(product.inventory_status)}`}
                    >
                      {product.inventory_status}
                    </span>
                  )}
                </td>

                <td className="border-b border-slate-200 p-4 text-slate-700">
                  {editingId === product.id ? (
                    <select
                      value={product.payment_status || ""}
                      onChange={(e) => {
                        const updatedProducts = [...products];

                        const index = updatedProducts.findIndex(
                          (p) => p.id === product.id,
                        );

                        updatedProducts[index].payment_status = e.target.value;

                        setProducts(updatedProducts);
                      }}
                      className="border p-1 rounded"
                    >
                      <option value="">Select Payment Status</option>

                      <option value="Unpaid">Unpaid</option>

                      <option value="Downpayment">Downpayment</option>

                      <option value="Fully Paid">Fully Paid</option>
                    </select>
                  ) : (
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold shadow-sm ${getPaymentColor(product.payment_status)}`}
                    >
                      {product.payment_status}
                    </span>
                  )}
                </td>
                <td className="border-b border-slate-200 p-4 text-slate-700">
                  {editingId === product.id ? (
                    <select
                      value={product.payment_mode || ""}
                      onChange={(e) => {
                        const updatedProducts = [...products];

                        const index = updatedProducts.findIndex(
                          (p) => p.id === product.id,
                        );

                        updatedProducts[index].payment_mode = e.target.value;

                        setProducts(updatedProducts);
                      }}
                      className="border p-1 rounded"
                    >
                      <option value="">Select Payment Mode</option>

                      <option value="Cash">Cash</option>

                      <option value="GCash">GCash</option>

                      <option value="Bank Transfer">Bank Transfer</option>
                    </select>
                  ) : (
                    <span>{product.payment_mode}</span>
                  )}
                </td>
                <td className="border-b border-slate-200 p-4 text-slate-700">
                  {editingId === product.id ? (
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={product.preorder}
                        onChange={(e) => {
                          const updatedProducts = [...products];

                          const index = updatedProducts.findIndex(
                            (p) => p.id === product.id,
                          );

                          updatedProducts[index].preorder = e.target.checked;

                          setProducts(updatedProducts);
                        }}
                      />
                      Preorder
                    </label>
                  ) : (
                    <span>{product.preorder ? "Yes" : "No"}</span>
                  )}
                </td>
                <td className="border-b border-slate-200 p-4 text-slate-700">
                  {editingId === product.id ? (
                    <select
                      value={product.production_status || ""}
                      onChange={(e) => {
                        const updatedProducts = [...products];

                        const index = updatedProducts.findIndex(
                          (p) => p.id === product.id,
                        );

                        updatedProducts[index].production_status =
                          e.target.value;

                        setProducts(updatedProducts);
                      }}
                      className="border p-1 rounded"
                    >
                      <option value="">Select Production Status</option>

                      <option value="For Production">For Production</option>

                      <option value="In Production">In Production</option>

                      <option value="Ready for Pickup">Ready for Pickup</option>

                      <option value="Claimed">Claimed</option>

                      <option value="On Hand">On Hand</option>
                    </select>
                  ) : (
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold shadow-sm ${getProductionColor(product.production_status)}`}
                    >
                      {product.production_status}
                    </span>
                  )}
                </td>
                <td className="border p-3 flex gap-2">
                  {editingId === product.id ? (
                    <button
                      onClick={() => updateProduct(product)}
                      className="bg-emerald-600 hover:bg-emerald-700 transition-all text-white px-4 py-2 rounded-xl font-medium"
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      onClick={() => setEditingId(product.id)}
                      className="bg-blue-600 hover:bg-blue-700 transition-all text-white px-4 py-2 rounded-xl font-medium"
                    >
                      Edit
                    </button>
                  )}

                  <button
                    onClick={() => deleteProduct(product.id)}
                    className="bg-red-600 hover:bg-red-700 transition-all text-white px-4 py-2 rounded-xl font-medium"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAnalyticsModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowAnalyticsModal(false)}
        >
          <div
            className="bg-white w-[95%] max-w-6xl rounded-3xl shadow-2xl p-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-slate-800">
                {analyticsType === "available" &&
                  "Available Inventory Analytics"}
                {analyticsType === "reserved" && "Reserved Inventory Analytics"}
                {analyticsType === "sold" && "Sold Inventory Analytics"}
                {analyticsType === "unpaid" && "Unpaid Inventory Analytics"}
                {analyticsType === "preorder" && "Preorder Analytics"}
              </h2>

              <button
                onClick={() => setShowAnalyticsModal(false)}
                className="text-3xl font-bold text-slate-700 hover:text-red-600 transition"
              >
                ✕
              </button>
            </div>

            {analyticsType === "available" && (
              <div className="flex gap-3 mb-6">
                <button
                  onClick={() => setActiveAnalyticsTab("design")}
                  className={`px-4 py-2 rounded-xl font-medium transition ${
                    activeAnalyticsTab === "design"
                      ? "bg-blue-600 text-white"
                      : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                  }`}
                >
                  Available by Design
                </button>

                <button
                  onClick={() => setActiveAnalyticsTab("size")}
                  className={`px-4 py-2 rounded-xl font-medium transition ${
                    activeAnalyticsTab === "size"
                      ? "bg-blue-600 text-white"
                      : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                  }`}
                >
                  Available by Size
                </button>
              </div>
            )}

            {analyticsType === "available" &&
              activeAnalyticsTab === "design" && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <h3 className="text-xl font-bold text-slate-800 mb-4">
                      Available by Design
                    </h3>

                    <div className="space-y-3">
                      {Object.entries(availableByDesign).map(
                        ([name, count]) => (
                          <div
                            key={name}
                            className="flex justify-between items-center bg-slate-100 rounded-xl p-4"
                          >
                            <div className="flex items-center gap-3">
                              <img
                                src={
                                  productImages[name] ||
                                  "/products/no-image.jpg"
                                }
                                alt={name}
                                className="w-14 h-14 rounded-lg object-cover"
                              />

                              <span className="font-medium text-slate-800">
                                {name}
                              </span>
                            </div>

                            <span className="text-2xl font-bold text-blue-600">
                              {count}
                            </span>
                          </div>
                        ),
                      )}
                    </div>
                  </div>

                  <div className="bg-slate-100 rounded-2xl p-6">
                    <h3 className="text-xl font-bold text-blue-600 mb-6">
                      Summary
                    </h3>

                    <div className="space-y-6">
                      <div>
                        <p className="text-slate-500">Total Available Items</p>

                        <p className="text-4xl font-bold text-blue-600">
                          {availableCount}
                        </p>
                      </div>

                      <div>
                        <p className="text-slate-500">Total Designs</p>

                        <p className="text-4xl font-bold text-green-600">
                          {Object.keys(availableByDesign).length}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            {analyticsType === "unpaid" && (
              <div className="flex gap-3 mb-6">
                <button
                  onClick={() => setActiveAnalyticsTab("customer")}
                  className={`px-4 py-2 rounded-xl font-medium transition ${
                    activeAnalyticsTab === "customer"
                      ? "bg-blue-600 text-white"
                      : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                  }`}
                >
                  Unpaid Customers
                </button>

                <button
                  onClick={() => setActiveAnalyticsTab("product")}
                  className={`px-4 py-2 rounded-xl font-medium transition ${
                    activeAnalyticsTab === "product"
                      ? "bg-blue-600 text-white"
                      : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                  }`}
                >
                  Unpaid Products
                </button>
              </div>
            )}

            {analyticsType === "preorder" && (
              <div className="flex gap-3 mb-6">
                <button
                  onClick={() => setActiveAnalyticsTab("production")}
                  className={`px-4 py-2 rounded-xl font-medium transition ${
                    activeAnalyticsTab === "production"
                      ? "bg-blue-600 text-white"
                      : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                  }`}
                >
                  Production Status
                </button>

                <button
                  onClick={() => setActiveAnalyticsTab("design")}
                  className={`px-4 py-2 rounded-xl font-medium transition ${
                    activeAnalyticsTab === "design"
                      ? "bg-blue-600 text-white"
                      : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                  }`}
                >
                  Preorders by Design
                </button>
              </div>
            )}

            {analyticsType === "available" && activeAnalyticsTab === "size" && (
              <div className="space-y-6">
                {Object.entries(availableBySize).map(([name, sizes]) => (
                  <div key={name} className="bg-slate-100 rounded-2xl p-5">
                    <div className="flex items-center gap-4 mb-5">
                      <img
                        src={productImages[name] || "/products/no-image.jpg"}
                        alt={name}
                        className="w-14 h-14 rounded-lg object-cover"
                      />

                      <h3 className="text-xl font-bold text-slate-800">
                        {name}
                      </h3>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {Object.entries(sizes as Record<string, number>).map(
                        ([size, count]) => (
                          <div
                            key={size}
                            className="bg-white rounded-xl p-4 text-center shadow-sm"
                          >
                            <p className="text-slate-500">{size}</p>

                            <p className="text-2xl font-bold text-blue-600">
                              {count}
                            </p>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
            {analyticsType === "sold" && (
              <div className="flex gap-3 mb-6">
                <button
                  onClick={() => setActiveAnalyticsTab("design")}
                  className={`px-4 py-2 rounded-xl font-medium transition ${
                    activeAnalyticsTab === "design"
                      ? "bg-blue-600 text-white"
                      : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                  }`}
                >
                  Sold by Design
                </button>

                <button
                  onClick={() => setActiveAnalyticsTab("size")}
                  className={`px-4 py-2 rounded-xl font-medium transition ${
                    activeAnalyticsTab === "size"
                      ? "bg-blue-600 text-white"
                      : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                  }`}
                >
                  Sold by Size
                </button>
              </div>
            )}
            {analyticsType === "sold" && activeAnalyticsTab === "design" && (
              <div className="space-y-3">
                {Object.entries(soldByDesign).map(([name, count]) => (
                  <div
                    key={name}
                    className="flex justify-between items-center bg-slate-100 rounded-xl p-4"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={productImages[name] || "/products/no-image.jpg"}
                        alt={name}
                        className="w-14 h-14 rounded-lg object-cover"
                      />

                      <span className="font-medium text-slate-800">{name}</span>
                    </div>

                    <span className="text-2xl font-bold text-green-600">
                      {count}
                    </span>
                  </div>
                ))}
              </div>
            )}
            {analyticsType === "sold" && activeAnalyticsTab === "size" && (
              <div className="space-y-6">
                {Object.entries(soldBySize).map(([name, sizes]) => (
                  <div key={name} className="bg-slate-100 rounded-2xl p-5">
                    <div className="flex items-center gap-4 mb-5">
                      <img
                        src={productImages[name] || "/products/no-image.jpg"}
                        alt={name}
                        className="w-14 h-14 rounded-lg object-cover"
                      />

                      <h3 className="text-xl font-bold text-slate-800">
                        {name}
                      </h3>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {Object.entries(sizes as Record<string, number>).map(
                        ([size, count]) => (
                          <div
                            key={size}
                            className="bg-white rounded-xl p-4 text-center"
                          >
                            <p className="text-slate-500">{size}</p>

                            <p className="text-2xl font-bold text-green-600">
                              {count}
                            </p>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
      {showDetailsModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setShowDetailsModal(false)}
        >
          <div
            className="bg-white w-[95%] max-w-5xl rounded-3xl shadow-2xl p-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-slate-900">
                {detailsType === "reserved" && "Reserved Items"}

                {detailsType === "unpaid" && "Unpaid Items"}

                {detailsType === "preorder" && "Preorder Tracker"}
              </h2>

              <button
                onClick={() => setShowDetailsModal(false)}
                className="text-3xl font-bold text-slate-800 hover:text-red-600 transition-all"
              >
                ✕
              </button>
            </div>
            {detailsType === "reserved" && (
              <table className="w-full text-slate-800">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="text-left p-3">Customer</th>
                    <th className="text-left p-3">Product</th>
                    <th className="text-left p-3">Size</th>
                    <th className="text-left p-3">Payment</th>
                    <th className="text-left p-3">Production</th>
                    <th className="text-left p-3">Remarks</th>
                  </tr>
                </thead>

                <tbody>
                  {products
                    .filter((p) => p.inventory_status === "Reserved")
                    .map((product) => (
                      <tr
                        key={product.id}
                        className="border-b border-slate-200 hover:bg-slate-50"
                      >
                        <td className="p-3">{product.customer_name}</td>
                        <td className="p-3">{product.name}</td>
                        <td className="p-3">{product.size}</td>
                        <td className="p-3">{product.payment_status}</td>
                        <td className="p-3">{product.production_status}</td>
                        <td className="p-3">{product.remarks}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            )}
            {detailsType === "unpaid" && (
              <table className="w-full text-slate-800">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="text-left p-3">Customer</th>
                    <th className="text-left p-3">Product</th>
                    <th className="text-left p-3">Size</th>
                    <th className="text-left p-3">Payment Status</th>
                    <th className="text-left p-3">Payment Mode</th>
                    <th className="text-left p-3">Remarks</th>
                  </tr>
                </thead>

                <tbody>
                  {products
                    .filter((p) => p.payment_status === "Unpaid")
                    .map((product) => (
                      <tr
                        key={product.id}
                        className="border-b border-slate-200 hover:bg-slate-50"
                      >
                        <td className="p-3">{product.customer_name}</td>
                        <td className="p-3">{product.name}</td>
                        <td className="p-3">{product.size}</td>

                        <td className="p-3">
                          <span className="px-3 py-1 rounded-full bg-red-100 text-red-700 font-semibold">
                            Unpaid
                          </span>
                        </td>

                        <td className="p-3">{product.payment_mode}</td>
                        <td className="p-3">{product.remarks}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            )}{" "}
            {detailsType === "preorder" && (
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <div className="bg-purple-50 border border-purple-200 rounded-2xl p-5 mb-6">
                  <p className="text-purple-700 font-medium">Total Preorders</p>

                  <p className="text-4xl font-bold text-purple-600">
                    {preorderCount}
                  </p>
                </div>
                <table className="w-full text-slate-800">
                  <thead className="bg-slate-100">
                    <tr>
                      <th className="text-left p-3">Customer</th>
                      <th className="text-left p-3">Product</th>
                      <th className="text-left p-3">Size</th>
                      <th className="text-left p-3">Production Status</th>
                      <th className="text-left p-3">Payment Status</th>
                      <th className="text-left p-3">Remarks</th>
                      <th className="text-left p-3">Lahutay</th>
                    </tr>
                  </thead>

                  <tbody>
                    {products
                      .filter((product) => product.preorder)
                      .map((product) => (
                        <tr
                          key={product.id}
                          className="border-b border-slate-200 hover:bg-slate-50"
                        >
                          <td className="p-3">
                            {product.customer_name || "-"}
                          </td>

                          <td className="p-3">{product.name}</td>

                          <td className="p-3">{product.size}</td>

                          <td className="p-3">
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-semibold ${getProductionColor(
                                product.production_status,
                              )}`}
                            >
                              {product.production_status}
                            </span>
                          </td>

                          <td className="p-3">{product.payment_status}</td>

                          <td className="p-3">{product.remarks || "-"}</td>
                          <td className="p-3">
                            <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 font-medium">
                              {lahutayMap[product.name] || "-"}
                            </span>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
      {showHistoryModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowHistoryModal(false)}
        >
          <div
            className="bg-white w-[95%] max-w-5xl rounded-3xl shadow-2xl p-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900">
                Inventory History
              </h2>

              <button
                onClick={() => setShowHistoryModal(false)}
                className="text-3xl font-bold text-slate-800 hover:text-red-600"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6">
              {historyLogs.length === 0 ? (
                <div className="text-center text-slate-500 py-10">
                  No history records found.
                </div>
              ) : (
                historyLogs.map((log) => (
                  <div
                    key={log.id}
                    className="border-l-4 border-blue-500 bg-slate-50 rounded-r-2xl p-5 shadow-sm"
                  >
                    <div className="text-sm text-slate-500 mb-2">
                      {new Date(log.created_at).toLocaleString()}
                    </div>

                    <div className="flex items-center gap-3">
                      <img
                        src={
                          productImages[log.product_name] ||
                          "/products/no-image.jpg"
                        }
                        alt={log.product_name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />

                      <div>
                        <div className="font-bold text-slate-900">
                          {log.product_name}
                        </div>

                        <div className="text-sm text-slate-500">
                          {log.field_name}
                        </div>
                      </div>
                    </div>

                    <div className="text-slate-700 mt-2">{log.field_name}</div>

                    <div className="flex items-center gap-3 mt-3">
                      <span className="bg-red-100 text-red-700 px-3 py-1 rounded-lg">
                        {log.old_value || "(blank)"}
                      </span>

                      <span className="text-slate-400 font-bold">→</span>

                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg">
                        {log.new_value || "(blank)"}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="flex justify-between items-center mt-8 pt-4 border-t border-slate-200">
              <button
                disabled={historyPage === 0}
                onClick={() => setHistoryPage((p) => p - 1)}
                className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>

              <span className="font-medium text-slate-700">
                Page {historyPage + 1} of {totalPages || 1}
              </span>

              <button
                disabled={historyPage >= totalPages - 1}
                onClick={() => setHistoryPage((p) => p + 1)}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
