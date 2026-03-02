import React, { useState, useEffect } from 'react';
import './OrderList.css';
import { createCustomer, getCustomers, deleteCustomer, deleteOrder, updateCustomer } from './orderService';
import { createProduct, getProducts, deleteProduct, updateProduct } from './orderService';
import { createOrder, getOrders, updateOrder } from './orderService';

const CrudOperations: React.FC = () => {
    // Customers
    const [customers, setCustomers] = useState<any[]>([]);
    const [newCustomer, setNewCustomer] = useState<string>('');
    
    // Products
    const [products, setProducts] = useState<any[]>([]);
    const [newProductName, setNewProductName] = useState<string>('');
    const [newProductPrice, setNewProductPrice] = useState<number>(0);
    
    // Orders
    const [orders, setOrders] = useState<any[]>([]);
    const [orderDate, setOrderDate] = useState<string>('');
    const [customerId, setCustomerId] = useState<number>(0);

    const [isLoading, setIsLoading] = useState<boolean>(false);

    // editing state
    const [editingCustomerId, setEditingCustomerId] = useState<number | null>(null);
    const [editingCustomerName, setEditingCustomerName] = useState<string>('');

    const [editingProductId, setEditingProductId] = useState<number | null>(null);
    const [editingProductName, setEditingProductName] = useState<string>('');
    const [editingProductPrice, setEditingProductPrice] = useState<number>(0);

    const [editingOrderId, setEditingOrderId] = useState<number | null>(null);
    const [editingOrderDate, setEditingOrderDate] = useState<string>('');
    const [editingOrderCustomerId, setEditingOrderCustomerId] = useState<number>(0);

    // Fetch Customers, Products, and Orders on load
    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            try {
                const customerResponse = await getCustomers();
                setCustomers(customerResponse.data);
                
                const productResponse = await getProducts();
                setProducts(productResponse.data);

                const orderResponse = await getOrders();
                setOrders(orderResponse.data);
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    // Handle Creating Customer
    const handleCreateCustomer = async () => {
        if (!newCustomer.trim()) {
            alert("Please enter a customer name.");
            return;
        }
        try {
            setIsLoading(true);
            await createCustomer({ name: newCustomer });
            const updatedCustomers = await getCustomers();
            setCustomers(updatedCustomers.data);
            setNewCustomer('');
        } catch (error) {
            alert("Error creating customer.");
        } finally {
            setIsLoading(false);
        }
    };

    // Handle Creating Product
    const handleCreateProduct = async () => {
        if (!newProductName.trim() || newProductPrice <= 0) {
            alert("Please enter product name and price.");
            return;
        }
        try {
            setIsLoading(true);
            await createProduct({ name: newProductName, price: newProductPrice });
            const updatedProducts = await getProducts();
            setProducts(updatedProducts.data);
            setNewProductName('');
            setNewProductPrice(0);
        } catch (error: any) {
            console.error("Create product error", error);
            const msg = error?.response?.data || "Error creating product.";
            alert(msg);
        } finally {
            setIsLoading(false);
        }
    };

    // Handle Creating Order
    const handleCreateOrder = async () => {
        if (!orderDate || !customerId) {
            alert("Please enter order date and customer ID.");
            return;
        }
        try {
            setIsLoading(true);
            await createOrder({ order_date: orderDate, customer: customerId });
            const updatedOrders = await getOrders();
            setOrders(updatedOrders.data);
            setOrderDate('');
            setCustomerId(0);
        } catch (error) {
            alert("Error creating order.");
        } finally {
            setIsLoading(false);
        }
    };

    // Handle starting an edit of a customer
    const handleStartEditCustomer = (customer: any) => {
        setEditingCustomerId(customer.customer_id);
        setEditingCustomerName(customer.name);
    };

    const handleCancelEditCustomer = () => {
        setEditingCustomerId(null);
        setEditingCustomerName('');
    };

    const handleSaveCustomer = async () => {
        if (editingCustomerId === null || !editingCustomerName.trim()) return;
        try {
            setIsLoading(true);
            await updateCustomer(editingCustomerId, { name: editingCustomerName });
            const updatedCustomers = await getCustomers();
            setCustomers(updatedCustomers.data);
            handleCancelEditCustomer();
        } catch (error) {
            alert('Error updating customer.');
        } finally {
            setIsLoading(false);
        }
    };

    // Handle Deleting Customer
    const handleDeleteCustomer = async (id: number) => {
        if (window.confirm("Are you sure you want to delete this customer?")) {
            try {
                setIsLoading(true);
                await deleteCustomer(id);
                const updatedCustomers = await getCustomers();
                setCustomers(updatedCustomers.data);
            } catch (error) {
                alert("Error deleting customer.");
            } finally {
                setIsLoading(false);
            }
        }
    };

    // Handle starting an edit of a product
    const handleStartEditProduct = (product: any) => {
        setEditingProductId(product.product_id);
        setEditingProductName(product.name);
        setEditingProductPrice(product.price);
    };

    const handleCancelEditProduct = () => {
        setEditingProductId(null);
        setEditingProductName('');
        setEditingProductPrice(0);
    };

    const handleSaveProduct = async () => {
        if (editingProductId === null || !editingProductName.trim() || editingProductPrice <= 0) return;
        try {
            setIsLoading(true);
            await updateProduct(editingProductId, { name: editingProductName, price: editingProductPrice });
            const updatedProducts = await getProducts();
            setProducts(updatedProducts.data);
            handleCancelEditProduct();
        } catch (error) {
            alert('Error updating product.');
        } finally {
            setIsLoading(false);
        }
    };

    // Handle Deleting Product
    const handleDeleteProduct = async (id: number) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            try {
                setIsLoading(true);
                await deleteProduct(id);
                const updatedProducts = await getProducts();
                setProducts(updatedProducts.data);
            } catch (error) {
                alert("Error deleting product.");
            } finally {
                setIsLoading(false);
            }
        }
    };

    // Handle starting an edit of an order
    const handleStartEditOrder = (order: any) => {
        setEditingOrderId(order.order_id);
        setEditingOrderDate(order.order_date);
        setEditingOrderCustomerId(order.customer);
    };

    const handleCancelEditOrder = () => {
        setEditingOrderId(null);
        setEditingOrderDate('');
        setEditingOrderCustomerId(0);
    };

    const handleSaveOrder = async () => {
        if (editingOrderId === null || !editingOrderDate || !editingOrderCustomerId) return;
        try {
            setIsLoading(true);
            await updateOrder(editingOrderId, { order_date: editingOrderDate, customer: editingOrderCustomerId });
            const updatedOrders = await getOrders();
            setOrders(updatedOrders.data);
            handleCancelEditOrder();
        } catch (error) {
            alert('Error updating order.');
        } finally {
            setIsLoading(false);
        }
    };

    // Handle Deleting Order
    const handleDeleteOrder = async (id: number) => {
        if (window.confirm("Are you sure you want to delete this order?")) {
            try {
                setIsLoading(true);
                await deleteOrder(id);
                const updatedOrders = await getOrders();
                setOrders(updatedOrders.data);
            } catch (error) {
                alert("Error deleting order.");
            } finally {
                setIsLoading(false);
            }
        }
    };

    return (
        <div className="dashboard-container">
            {/* Page Header */}
            <div className="header-section">
                <h1 className="header-title">Order Management System</h1>
                <div className="header-underline"></div>
                <p className="header-subtitle">Manage customers, products and orders efficiently</p>
            </div>

            {/* Product Form */}
            <div className="form-container">
                <h3 className="form-title">Add New Product</h3>
                <div className="flex space-x-2">
                    <input 
                        type="text" 
                        placeholder="Enter product name" 
                        value={newProductName} 
                        onChange={(e) => setNewProductName(e.target.value)} 
                        className="form-input"
                    />
                    <input 
                        type="number" 
                        placeholder="Enter price (PHP)" 
                        value={newProductPrice} 
                        onChange={(e) => setNewProductPrice(parseFloat(e.target.value))} 
                        className="w-32 form-input"
                    />
                    <button onClick={handleCreateProduct} disabled={isLoading}
                        className="form-button form-button-success"
                    >
                        {isLoading ? "Creating..." : "Add Product"}
                    </button>
                </div>
            </div>

            {/* Customer Form */}
            <div className="form-container">
                <h3 className="form-title">Add New Customer</h3>
                <div className="flex space-x-2">
                    <input 
                        type="text" 
                        placeholder="Enter customer name" 
                        value={newCustomer} 
                        onChange={(e) => setNewCustomer(e.target.value)} 
                        className="form-input"
                    />
                    <button onClick={handleCreateCustomer} disabled={isLoading}
                        className="form-button form-button-primary"
                    >
                        {isLoading ? "Creating..." : "Add Customer"}
                    </button>
                </div>
            </div>

            {/* Order Form */}
            <div className="form-container">
                <h3 className="form-title">Create New Order</h3>
                <div className="flex flex-wrap gap-2 items-center">
                    <input 
                        type="date" 
                        value={orderDate} 
                        onChange={(e) => setOrderDate(e.target.value)} 
                        className="form-input"
                    />
                    <select 
                        value={customerId} 
                        onChange={(e) => setCustomerId(parseInt(e.target.value))}
                        className="form-input"
                    >
                        <option value="">Select Customer</option>
                        {customers.map((customer) => (
                            <option key={customer.customer_id} value={customer.customer_id}>
                                {customer.name}
                            </option>
                        ))}
                    </select>
                    <button onClick={handleCreateOrder} disabled={isLoading}
                        className="form-button form-button-indigo"
                    >
                        {isLoading ? "Creating..." : "Add Order"}
                    </button>
                </div>
            </div>

            {/* Products Section */}
            <div className="divider-horizontal"></div>
            <div className="data-section">
                <h2 className="section-title">
                    <span>Existing Products</span>
                    <span className="section-title-subtitle">prices in PHP</span>
                </h2>
                {products.length === 0 ? (
                    <div className="text-center py-12 text-gray-500 bg-white rounded-lg border border-gray-200">
                        <p className="text-lg">No products yet. Create your first product above.</p>
                    </div>
                ) : (
                    <div className="space-y-2">
                        {products.map((product) => (
                            <div key={product.product_id} className="bg-white border border-gray-300 rounded-lg p-4 hover:shadow-md transition-all duration-200">
                                {editingProductId === product.product_id ? (
                                    <div className="product-edit-row">
                                        <input
                                            className="edit-input flex-1"
                                            value={editingProductName}
                                            onChange={(e) => setEditingProductName(e.target.value)}
                                        />
                                        <input
                                            type="number"
                                            className="edit-input w-32"
                                            value={editingProductPrice}
                                            onChange={(e) => setEditingProductPrice(parseFloat(e.target.value))}
                                        />
                                        <button onClick={handleSaveProduct} className="btn-save">
                                            Save
                                        </button>
                                        <button onClick={handleCancelEditProduct} className="btn-cancel">
                                            Cancel
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex justify-between items-center">
                                        <div className="flex-1">
                                            <p className="font-semibold text-gray-800">{product.name}</p>
                                        </div>
                                        <div className="flex items-center space-x-4">
                                            <p className="text-xl font-bold text-blue-600">PHP {product.price.toLocaleString('en-PH')}</p>
                                            <div className="action-buttons">
                                                <button onClick={() => handleStartEditProduct(product)} className="btn-edit">
                                                    Edit
                                                </button>
                                                <button onClick={() => handleDeleteProduct(product.product_id)} className="btn-delete">
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Customers and Orders Grid */}
            <div className="divider-horizontal"></div>
            <div className="management-grid">
                {/* Customers Section */}
                <div className="data-section">
                    <h2 className="section-title">Customers</h2>
                    {customers.length === 0 ? (
                        <div className="text-center py-12 text-gray-500 bg-white rounded-lg border border-gray-200">
                            <p className="text-lg">No customers yet.</p>
                        </div>
                    ) : (
                        <div className="section-card">
                            <div className="space-y-0">
                                {customers.map((customer) => (
                                    <li key={customer.customer_id} className="data-row" style={{ listStyle: 'none' }}>
                                        {editingCustomerId === customer.customer_id ? (
                                            <div className="flex gap-2 w-full">
                                                <input
                                                    className="edit-input flex-1"
                                                    value={editingCustomerName}
                                                    onChange={(e) => setEditingCustomerName(e.target.value)}
                                                />
                                                <button onClick={handleSaveCustomer} className="btn-save">
                                                    Save
                                                </button>
                                                <button onClick={handleCancelEditCustomer} className="btn-cancel">
                                                    Cancel
                                                </button>
                                            </div>
                                        ) : (
                                            <>
                                                <div className="flex-1">
                                                    <p className="data-label">{customer.name}</p>
                                                    <p className="data-sublabel">ID: {customer.customer_id}</p>
                                                </div>
                                                <div className="action-buttons">
                                                    <button onClick={() => handleStartEditCustomer(customer)} className="btn-edit">
                                                        Edit
                                                    </button>
                                                    <button onClick={() => handleDeleteCustomer(customer.customer_id)} className="btn-delete">
                                                        Delete
                                                    </button>
                                                </div>
                                            </>
                                        )}
                                    </li>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Orders Section */}
                <div className="data-section">
                    <h2 className="section-title">Orders</h2>
                    {orders.length === 0 ? (
                        <div className="text-center py-12 text-gray-500 bg-white rounded-lg border border-gray-200">
                            <p className="text-lg">No orders yet.</p>
                        </div>
                    ) : (
                        <div className="section-card">
                            <div className="space-y-0">
                                {orders.map((order) => (
                                    <li key={order.order_id} className="data-row" style={{ listStyle: 'none' }}>
                                        {editingOrderId === order.order_id ? (
                                            <div className="flex flex-wrap gap-2 items-center w-full">
                                                <input
                                                    type="date"
                                                    value={editingOrderDate}
                                                    onChange={(e) => setEditingOrderDate(e.target.value)}
                                                    className="edit-input"
                                                />
                                                <select
                                                    value={editingOrderCustomerId}
                                                    onChange={(e) => setEditingOrderCustomerId(parseInt(e.target.value))}
                                                    className="edit-input"
                                                >
                                                    <option value="">Select Customer</option>
                                                    {customers.map((c) => (
                                                        <option key={c.customer_id} value={c.customer_id}>
                                                            {c.name}
                                                        </option>
                                                    ))}
                                                </select>
                                                <button onClick={handleSaveOrder} className="btn-save">
                                                    Save
                                                </button>
                                                <button onClick={handleCancelEditOrder} className="btn-cancel">
                                                    Cancel
                                                </button>
                                            </div>
                                        ) : (
                                            <>
                                                <div className="flex-1">
                                                    <p className="data-label">{order.order_date}</p>
                                                    <p className="data-sublabel">Customer ID: {order.customer}</p>
                                                </div>
                                                <div className="action-buttons">
                                                    <button onClick={() => handleStartEditOrder(order)} className="btn-edit">
                                                        Edit
                                                    </button>
                                                    <button onClick={() => handleDeleteOrder(order.order_id)} className="btn-delete">
                                                        Delete
                                                    </button>
                                                </div>
                                            </>
                                        )}
                                    </li>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CrudOperations;