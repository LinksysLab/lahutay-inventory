"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function DashboardPage() {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    const { data, error } = await supabase.from("products").select("*");

    if (error) {
      console.log(error);
      return;
    }

    setProducts(data || []);
  }

  // TOTAL AVAILABLE
  const availableProducts = products.filter(
    (p) => p.inventory_status === "Available",
  );

  // TOTAL PREORDERS
  const preorderProducts = products.filter((p) => p.preorder === true);

  // AVAILABLE PER DESIGN
  const availablePerDesign = availableProducts.reduce(
    (acc: Record<string, number>, product) => {
      if (!acc[product.name]) {
        acc[product.name] = 0;
      }

      acc[product.name] += 1;

      return acc;
    },
    {},
  );

  // AVAILABLE PER SIZE BY DESIGN
  const sizePerDesign = availableProducts.reduce(
    (acc, product) => {
      if (!acc[product.name]) {
        acc[product.name] = {};
      }

      if (!acc[product.name][product.size]) {
        acc[product.name][product.size] = 0;
      }

      acc[product.name][product.size] += 1;

      return acc;
    },
    {} as Record<string, Record<string, number>>,
  );

  return (
    <div className="min-h-screen bg-slate-200 p-6">
      <h1 className="text-4xl font-bold text-slate-800 mb-8">
        Inventory Dashboard
      </h1>

      {/* SUMMARY CARDS */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-slate-600 mb-2">
            Total Available Products
          </h2>

          <p className="text-5xl font-bold text-green-600">
            {availableProducts.length}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-slate-600 mb-2">
            Total Preorders
          </h2>

          <p className="text-5xl font-bold text-orange-500">
            {preorderProducts.length}
          </p>
        </div>
      </div>

      {/* AVAILABLE PER DESIGN */}

      <div className="bg-white rounded-2xl shadow-md p-6 mb-10">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          Available Per Design
        </h2>

        <div className="space-y-3">
          {Object.entries(availablePerDesign).map(([name, count]) => (
            <div key={name} className="flex justify-between border-b pb-2">
              <span className="text-slate-700">{name}</span>

              <span className="font-bold text-blue-600">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* AVAILABLE PER SIZE */}

      <div className="bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          Available Sizes By Design
        </h2>

        <div className="space-y-8">
          {Object.entries(sizePerDesign).map(([name, sizes]) => (
            <div key={name}>
              <h3 className="text-xl font-semibold text-slate-700 mb-3">
                {name}
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {Object.entries(sizes as Record<string, number>).map(
                  ([size, count]) => (
                    <div
                      key={size}
                      className="bg-slate-100 rounded-xl p-4 text-center"
                    >
                      <p className="text-slate-600">{size}</p>

                      <p className="text-2xl font-bold text-slate-800">
                        {count}
                      </p>
                    </div>
                  ),
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
