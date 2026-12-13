import { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("splash");

  const [quantities, setQuantities] = useState({
    shirt: 0,
    pants: 0,
    kurti: 0,
    kidsWear: 0
  });

  const [cart, setCart] = useState([]);

  const [pickupDetails, setPickupDetails] = useState({
    address: "",
    date: "",
    time: "",
    phone: ""
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [orders, setOrders] = useState([]);

  // Frontend-only registered users. Later this will be replaced by MySQL.
  const [users, setUsers] = useState([]);

  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: ""
  });

  const [loginDetails, setLoginDetails] = useState({
    identifier: "",
    password: ""
  });

  const [signupDetails, setSignupDetails] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: ""
  });

  const prices = {
    shirt: 5,
    pants: 7,
    kurti: 6,
    kidsWear: 4
  };

  const getTotal = (q) => {
    return (
      q.shirt * prices.shirt +
      q.pants * prices.pants +
      q.kurti * prices.kurti +
      q.kidsWear * prices.kidsWear
    );
  };

  const resetQuantities = () => {
    setQuantities({
      shirt: 0,
      pants: 0,
      kurti: 0,
      kidsWear: 0
    });
  };

  const addToCart = (serviceName) => {
    const hasItems =
      quantities.shirt > 0 ||
      quantities.pants > 0 ||
      quantities.kurti > 0 ||
      quantities.kidsWear > 0;

    if (!hasItems) {
      alert("Please select at least one clothing item.");
      return;
    }

    setCart([
      ...cart,
      {
        service: serviceName,
        quantities: { ...quantities }
      }
    ]);

    resetQuantities();
    setPage("cart");
  };

  const updateCartQuantity = (cartIndex, item, change) => {
    const updatedCart = [...cart];

    const newQuantity = Math.max(
      0,
      updatedCart[cartIndex].quantities[item] + change
    );

    updatedCart[cartIndex].quantities[item] = newQuantity;

    setCart(updatedCart);
  };

  const getCartTotal = () => {
    return cart.reduce(
      (total, item) => total + getTotal(item.quantities),
      0
    );
  };

  const closeMenu = () => setMenuOpen(false);

  const goToPage = (nextPage) => {
    closeMenu();
    setPage(nextPage);
  };

  const getOrderServices = (order) => {
    return order.cart.map((item) => item.service).join(" + ");
  };

  const renderServicePage = (serviceName, icon) => (
    <div className="home-page">

      <h1>
        {serviceName} {icon}
      </h1>

      <p>Select the quantity of clothes</p>

      <div className="clothes-list">

        {/* SHIRT */}
        <div className="clothes-item">

          <div>
            <h3>👔 Shirt</h3>
            <p>₹5 each</p>
          </div>

          <div className="quantity">

            <button
              onClick={() =>
                setQuantities({
                  ...quantities,
                  shirt: Math.max(0, quantities.shirt - 1)
                })
              }
            >
              −
            </button>

            <span>{quantities.shirt}</span>

            <button
              onClick={() =>
                setQuantities({
                  ...quantities,
                  shirt: quantities.shirt + 1
                })
              }
            >
              +
            </button>

          </div>

        </div>


        {/* PANTS */}
        <div className="clothes-item">

          <div>
            <h3>👖 Pants</h3>
            <p>₹7 each</p>
          </div>

          <div className="quantity">

            <button
              onClick={() =>
                setQuantities({
                  ...quantities,
                  pants: Math.max(0, quantities.pants - 1)
                })
              }
            >
              −
            </button>

            <span>{quantities.pants}</span>

            <button
              onClick={() =>
                setQuantities({
                  ...quantities,
                  pants: quantities.pants + 1
                })
              }
            >
              +
            </button>

          </div>

        </div>


        {/* KURTI */}
        <div className="clothes-item">

          <div>
            <h3>👗 Kurti</h3>
            <p>₹6 each</p>
          </div>

          <div className="quantity">

            <button
              onClick={() =>
                setQuantities({
                  ...quantities,
                  kurti: Math.max(0, quantities.kurti - 1)
                })
              }
            >
              −
            </button>

            <span>{quantities.kurti}</span>

            <button
              onClick={() =>
                setQuantities({
                  ...quantities,
                  kurti: quantities.kurti + 1
                })
              }
            >
              +
            </button>

          </div>

        </div>


        {/* KIDS WEAR */}
        <div className="clothes-item">

          <div>
            <h3>🧒 Kids Wear</h3>
            <p>₹4 each</p>
          </div>

          <div className="quantity">

            <button
              onClick={() =>
                setQuantities({
                  ...quantities,
                  kidsWear: Math.max(0, quantities.kidsWear - 1)
                })
              }
            >
              −
            </button>

            <span>{quantities.kidsWear}</span>

            <button
              onClick={() =>
                setQuantities({
                  ...quantities,
                  kidsWear: quantities.kidsWear + 1
                })
              }
            >
              +
            </button>

          </div>

        </div>

      </div>


      {/* TOTAL */}
      <div className="cart-total">

        <h2>
          Total: ₹{getTotal(quantities)}
        </h2>

      </div>


      {/* ADD TO CART */}
      <button
        className="login-button"
        onClick={() => addToCart(serviceName)}
      >
        🛒 Add to Cart
      </button>


      {/* BACK */}
      <button
        className="login-button"
        onClick={() => {
          resetQuantities();
          setPage("home");
        }}
      >
        ← Back to Services
      </button>

    </div>
  );


  return (
    <div className="app">


      {/* ================= SPLASH ================= */}

      {page === "splash" && (
        <div className="splash">

          <img
            src="/logo-vastra.jpeg"
            alt="VastraMitra Logo"
            className="logo"
          />

          <p className="tagline">
            Pure care of every wear
          </p>

          <button
            className="start-button"
            onClick={() => setPage("login")}
          >
            Get Started
          </button>

        </div>
      )}


      {/* ================= LOGIN ================= */}

      {page === "login" && (
        <div className="login-page">

          <div className="login-card">

            <h1>Welcome Back 👋</h1>

            <p>Login to VastraMitra</p>

            <input
              type="text"
              placeholder="Email or Phone Number"
              value={loginDetails.identifier}
              onChange={(e) =>
                setLoginDetails({ ...loginDetails, identifier: e.target.value })
              }
            />

            <input
              type="password"
              placeholder="Password"
              value={loginDetails.password}
              onChange={(e) =>
                setLoginDetails({ ...loginDetails, password: e.target.value })
              }
            />

            <button
              className="login-button"
              onClick={() => {
                const identifier = loginDetails.identifier.trim().toLowerCase();
                const password = loginDetails.password;

                if (!identifier || !password) {
                  alert("Please enter your email/phone number and password.");
                  return;
                }

                const foundUser = users.find(
                  (registeredUser) =>
                    (registeredUser.email.toLowerCase() === identifier ||
                      registeredUser.phone.toLowerCase() === identifier) &&
                    registeredUser.password === password
                );

                if (!foundUser) {
                  const accountExists = users.some(
                    (registeredUser) =>
                      registeredUser.email.toLowerCase() === identifier ||
                      registeredUser.phone.toLowerCase() === identifier
                  );

                  if (accountExists) {
                    alert("Incorrect password. Please try again.");
                  } else {
                    alert("Account not found. Please Sign Up first.");
                  }
                  return;
                }

                setUser(foundUser);
                setPage("home");
              }}
            >
              Login
            </button>

            <p>
              Don't have an account?

              <span
                onClick={() => setPage("signup")}
              >
                Sign Up
              </span>

            </p>

          </div>

        </div>
      )}


      {/* ================= SIGNUP ================= */}

      {page === "signup" && (
        <div className="login-page">

          <div className="login-card">

            <h1>Create Account</h1>

            <p>Join VastraMitra</p>

            <input
              type="text"
              placeholder="First Name"
              value={signupDetails.firstName}
              onChange={(e) =>
                setSignupDetails({ ...signupDetails, firstName: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="Last Name"
              value={signupDetails.lastName}
              onChange={(e) =>
                setSignupDetails({ ...signupDetails, lastName: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="Phone Number"
              value={signupDetails.phone}
              onChange={(e) =>
                setSignupDetails({ ...signupDetails, phone: e.target.value })
              }
            />

            <input
              type="email"
              placeholder="Email"
              value={signupDetails.email}
              onChange={(e) =>
                setSignupDetails({ ...signupDetails, email: e.target.value })
              }
            />

            <input
              type="password"
              placeholder="Password"
              value={signupDetails.password}
              onChange={(e) =>
                setSignupDetails({ ...signupDetails, password: e.target.value })
              }
            />

            <button
              className="login-button"
              onClick={() => {
                if (
                  !signupDetails.firstName ||
                  !signupDetails.lastName ||
                  !signupDetails.phone ||
                  !signupDetails.email ||
                  !signupDetails.password
                ) {
                  alert("Please fill all signup details.");
                  return;
                }

                const normalizedPhone = signupDetails.phone.trim().toLowerCase();
                const normalizedEmail = signupDetails.email.trim().toLowerCase();

                const alreadyExists = users.some(
                  (registeredUser) =>
                    registeredUser.phone.toLowerCase() === normalizedPhone ||
                    registeredUser.email.toLowerCase() === normalizedEmail
                );

                if (alreadyExists) {
                  alert("An account with this email or phone number already exists. Please Login.");
                  return;
                }

                const newUser = {
                  firstName: signupDetails.firstName.trim(),
                  lastName: signupDetails.lastName.trim(),
                  phone: signupDetails.phone.trim(),
                  email: signupDetails.email.trim(),
                  password: signupDetails.password
                };

                setUsers([...users, newUser]);
                setUser(newUser);

                setLoginDetails({
                  identifier: "",
                  password: ""
                });

                alert("Account created successfully! Please login to continue.");
                setPage("login");
              }}
            >
              Create Account
            </button>

            <p>
              Already have an account?

              <span
                onClick={() => setPage("login")}
              >
                Login
              </span>

            </p>

          </div>

        </div>
      )}


      {/* ================= HOME ================= */}

      {page === "home" && (
        <div className="dashboard-page">

          <header className="top-bar">
            <button
              className="menu-button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              ☰
            </button>

            <div className="top-brand">
              <img src="/logo-vastra.jpeg" alt="VastraMitra" />
              <span>VastraMitra</span>
            </div>

            <button
              className="notification-button"
              onClick={() => goToPage("orders")}
              aria-label="Notifications"
            >
              🔔
            </button>
          </header>

          <div className="home-content">
            <div className="welcome-section">
              <p className="small-label">Welcome back 👋</p>
              <h1>Pure care of every wear</h1>
              <p>Choose a service for your clothes</p>
            </div>

            <div className="services">
              <button
                className="service-card"
                onClick={() => {
                  resetQuantities();
                  setPage("washing");
                }}
              >
                🧺
                <span>Washing</span>
              </button>

              <button
                className="service-card"
                onClick={() => {
                  resetQuantities();
                  setPage("ironing");
                }}
              >
                👔
                <span>Ironing</span>
              </button>

              <button
                className="service-card"
                onClick={() => {
                  resetQuantities();
                  setPage("starching");
                }}
              >
                ✨
                <span>Starching</span>
              </button>

              <button
                className="service-card"
                onClick={() => {
                  resetQuantities();
                  setPage("dryCleaning");
                }}
              >
                🧥
                <span>Dry Cleaning</span>
              </button>
            </div>

            <button
              className="cart-home-button"
              onClick={() => setPage("cart")}
            >
              🛒 View Cart
              <span>{cart.length}</span>
            </button>

            {orders.length > 0 && (
              <div className="active-order-card">
                <div className="active-order-heading">
                  <div>
                    <p>ACTIVE ORDER</p>
                    <h2>#{orders[0].id}</h2>
                  </div>
                  <span className="status-badge">{orders[0].status}</span>
                </div>

                <p className="order-service-text">
                  {getOrderServices(orders[0])}
                </p>

                <div className="order-info-row">
                  <span>📅 {orders[0].date}</span>
                  <strong>₹{orders[0].total}</strong>
                </div>

                <button
                  className="track-button"
                  onClick={() => setPage("trackOrder")}
                >
                  📍 Track Order →
                </button>
              </div>
            )}
          </div>

          {/* DASHBOARD MENU */}
          {menuOpen && (
            <div className="menu-overlay" onClick={closeMenu}>
              <aside
                className="side-menu"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="side-menu-header">
                  <div className="menu-brand">
                    <img src="/logo-vastra.jpeg" alt="VastraMitra" />
                    <div>
                      <h2>VastraMitra</h2>
                      <p>Pure care of every wear</p>
                    </div>
                  </div>

                  <button
                    className="close-menu"
                    onClick={closeMenu}
                    aria-label="Close menu"
                  >
                    ×
                  </button>
                </div>

                <div className="menu-links">
                  <button
                    className={page === "home" ? "menu-link active" : "menu-link"}
                    onClick={() => goToPage("home")}
                  >
                    <span>🏠</span> Home
                  </button>

                  <button
                    className={page === "orders" ? "menu-link active" : "menu-link"}
                    onClick={() => goToPage("orders")}
                  >
                    <span>📦</span> My Orders
                  </button>

                  <button
                    className={page === "trackOrder" ? "menu-link active" : "menu-link"}
                    onClick={() => goToPage("trackOrder")}
                  >
                    <span>📍</span> Track Order
                  </button>

                  <button
                    className={page === "profile" ? "menu-link active" : "menu-link"}
                    onClick={() => goToPage("profile")}
                  >
                    <span>👤</span> Profile
                  </button>

                  <button
                    className="menu-link"
                    onClick={() => alert("Notifications will be available soon.")}
                  >
                    <span>🔔</span> Notifications
                  </button>

                  <button
                    className="menu-link"
                    onClick={() => alert("Offers will be available soon.")}
                  >
                    <span>🎟️</span> Offers
                  </button>

                  <button
                    className="menu-link"
                    onClick={() => alert("Help & Support will be available soon.")}
                  >
                    <span>❓</span> Help & Support
                  </button>

                  <button
                    className="menu-link"
                    onClick={() => alert("Settings will be available soon.")}
                  >
                    <span>⚙️</span> Settings
                  </button>
                </div>

                <button
                  className="logout-link"
                  onClick={() => goToPage("login")}
                >
                  <span>🚪</span> Logout
                </button>
              </aside>
            </div>
          )}

        </div>
      )}

      {/* ================= ORDERS ================= */}

      {page === "orders" && (
        <div className="dashboard-page inner-page">
          <header className="top-bar">
            <button
              className="menu-button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              ☰
            </button>
            <div className="page-title">📦 My Orders</div>
            <button
              className="notification-button"
              onClick={() => setPage("home")}
            >
              🏠
            </button>
          </header>

          <div className="inner-content">
            <h1>Your Orders</h1>
            <p className="page-subtitle">View your current and previous orders</p>

            {orders.length === 0 ? (
              <div className="empty-state">
                <div>📦</div>
                <h2>No orders yet</h2>
                <p>Your laundry orders will appear here.</p>
                <button
                  className="login-button"
                  onClick={() => setPage("home")}
                >
                  Start an Order
                </button>
              </div>
            ) : (
              orders.map((order) => (
                <div className="order-card" key={order.id}>
                  <div className="order-card-top">
                    <div>
                      <span className="order-label">ORDER</span>
                      <h2>#{order.id}</h2>
                    </div>
                    <span className="status-badge">{order.status}</span>
                  </div>

                  <p>{getOrderServices(order)}</p>
                  <div className="order-card-details">
                    <span>📅 {order.date}</span>
                    <strong>₹{order.total}</strong>
                  </div>

                  <button
                    className="track-button"
                    onClick={() => setPage("trackOrder")}
                  >
                    📍 Track Order
                  </button>
                </div>
              ))
            )}
          </div>

          {menuOpen && (
            <div className="menu-overlay" onClick={closeMenu}>
              <aside className="side-menu" onClick={(e) => e.stopPropagation()}>
                <div className="side-menu-header">
                  <div className="menu-brand">
                    <img src="/logo-vastra.jpeg" alt="VastraMitra" />
                    <div>
                      <h2>VastraMitra</h2>
                      <p>Pure care of every wear</p>
                    </div>
                  </div>
                  <button className="close-menu" onClick={closeMenu}>×</button>
                </div>

                <div className="menu-links">
                  <button className="menu-link" onClick={() => goToPage("home")}><span>🏠</span> Home</button>
                  <button className="menu-link active" onClick={() => goToPage("orders")}><span>📦</span> My Orders</button>
                  <button className="menu-link" onClick={() => goToPage("trackOrder")}><span>📍</span> Track Order</button>
                  <button className="menu-link" onClick={() => goToPage("profile")}><span>👤</span> Profile</button>
                  <button className="menu-link" onClick={() => alert("Notifications will be available soon.")}><span>🔔</span> Notifications</button>
                  <button className="menu-link" onClick={() => alert("Offers will be available soon.")}><span>🎟️</span> Offers</button>
                  <button className="menu-link" onClick={() => alert("Help & Support will be available soon.")}><span>❓</span> Help & Support</button>
                  <button className="menu-link" onClick={() => alert("Settings will be available soon.")}><span>⚙️</span> Settings</button>
                </div>
                <button className="logout-link" onClick={() => goToPage("login")}><span>🚪</span> Logout</button>
              </aside>
            </div>
          )}
        </div>
      )}

      {/* ================= TRACK ORDER ================= */}

      {page === "trackOrder" && (
        <div className="dashboard-page inner-page">
          <header className="top-bar">
            <button className="menu-button" onClick={() => setMenuOpen(true)}>☰</button>
            <div className="page-title">📍 Track Order</div>
            <button className="notification-button" onClick={() => setPage("home")}>🏠</button>
          </header>

          <div className="inner-content">
            <h1>Track Your Order</h1>

            {orders.length === 0 ? (
              <div className="empty-state">
                <div>📍</div>
                <h2>No active order</h2>
                <p>Place an order to track your laundry.</p>
                <button className="login-button" onClick={() => setPage("home")}>
                  Start an Order
                </button>
              </div>
            ) : (
              <div className="tracking-card">
                <div className="tracking-header">
                  <div>
                    <span className="order-label">CURRENT ORDER</span>
                    <h2>#{orders[0].id}</h2>
                  </div>
                  <strong>₹{orders[0].total}</strong>
                </div>

                <p className="tracking-service">{getOrderServices(orders[0])}</p>

                <div className="tracking-timeline">
                  <div className="timeline-step completed">
                    <span>✓</span>
                    <div><strong>Order Placed</strong><small>Your order has been confirmed</small></div>
                  </div>
                  <div className="timeline-line"></div>
                  <div className="timeline-step completed">
                    <span>✓</span>
                    <div><strong>Pickup Scheduled</strong><small>{orders[0].date} at {orders[0].time}</small></div>
                  </div>
                  <div className="timeline-line"></div>
                  <div className="timeline-step current">
                    <span>●</span>
                    <div><strong>Pickup / Processing</strong><small>Your clothes are being handled</small></div>
                  </div>
                  <div className="timeline-line"></div>
                  <div className="timeline-step">
                    <span>○</span>
                    <div><strong>Ready for Delivery</strong><small>Coming next</small></div>
                  </div>
                  <div className="timeline-line"></div>
                  <div className="timeline-step">
                    <span>○</span>
                    <div><strong>Out for Delivery</strong><small>Coming next</small></div>
                  </div>
                  <div className="timeline-line"></div>
                  <div className="timeline-step">
                    <span>○</span>
                    <div><strong>Delivered</strong><small>Coming next</small></div>
                  </div>
                </div>

                <button className="login-button" onClick={() => setPage("home")}>
                  ← Back to Home
                </button>
              </div>
            )}
          </div>

          {menuOpen && (
            <div className="menu-overlay" onClick={closeMenu}>
              <aside className="side-menu" onClick={(e) => e.stopPropagation()}>
                <div className="side-menu-header">
                  <div className="menu-brand">
                    <img src="/logo-vastra.jpeg" alt="VastraMitra" />
                    <div><h2>VastraMitra</h2><p>Pure care of every wear</p></div>
                  </div>
                  <button className="close-menu" onClick={closeMenu}>×</button>
                </div>
                <div className="menu-links">
                  <button className="menu-link" onClick={() => goToPage("home")}><span>🏠</span> Home</button>
                  <button className="menu-link" onClick={() => goToPage("orders")}><span>📦</span> My Orders</button>
                  <button className="menu-link active" onClick={() => goToPage("trackOrder")}><span>📍</span> Track Order</button>
                  <button className="menu-link" onClick={() => goToPage("profile")}><span>👤</span> Profile</button>
                  <button className="menu-link" onClick={() => alert("Notifications will be available soon.")}><span>🔔</span> Notifications</button>
                  <button className="menu-link" onClick={() => alert("Offers will be available soon.")}><span>🎟️</span> Offers</button>
                  <button className="menu-link" onClick={() => alert("Help & Support will be available soon.")}><span>❓</span> Help & Support</button>
                  <button className="menu-link" onClick={() => alert("Settings will be available soon.")}><span>⚙️</span> Settings</button>
                </div>
                <button className="logout-link" onClick={() => goToPage("login")}><span>🚪</span> Logout</button>
              </aside>
            </div>
          )}
        </div>
      )}

      {/* ================= PROFILE ================= */}

      {page === "profile" && (
        <div className="dashboard-page inner-page">
          <header className="top-bar">
            <button className="menu-button" onClick={() => setMenuOpen(true)}>☰</button>
            <div className="page-title">👤 Profile</div>
            <button className="notification-button" onClick={() => setPage("home")}>🏠</button>
          </header>

          <div className="inner-content">
            <div className="profile-card">
              <div className="profile-avatar">👤</div>
              <h1>
                {user.firstName || user.lastName
                  ? `${user.firstName} ${user.lastName}`
                  : "VastraMitra User"}
              </h1>
              <p>Your personal laundry profile</p>

              <div className="profile-info">
                <div><span>📱</span><div><small>Phone</small><strong>{user.phone || "Not added yet"}</strong></div></div>
                <div><span>📧</span><div><small>Email</small><strong>{user.email || "Not added yet"}</strong></div></div>
                <div><span>📍</span><div><small>Saved Address</small><strong>{pickupDetails.address || "Not added yet"}</strong></div></div>
              </div>

              <button
                className="login-button"
                onClick={() => {
                  setPage("signup");
                }}
              >
                ✏️ Edit Profile
              </button>
            </div>
          </div>

          {menuOpen && (
            <div className="menu-overlay" onClick={closeMenu}>
              <aside className="side-menu" onClick={(e) => e.stopPropagation()}>
                <div className="side-menu-header">
                  <div className="menu-brand">
                    <img src="/logo-vastra.jpeg" alt="VastraMitra" />
                    <div><h2>VastraMitra</h2><p>Pure care of every wear</p></div>
                  </div>
                  <button className="close-menu" onClick={closeMenu}>×</button>
                </div>
                <div className="menu-links">
                  <button className="menu-link" onClick={() => goToPage("home")}><span>🏠</span> Home</button>
                  <button className="menu-link" onClick={() => goToPage("orders")}><span>📦</span> My Orders</button>
                  <button className="menu-link" onClick={() => goToPage("trackOrder")}><span>📍</span> Track Order</button>
                  <button className="menu-link active" onClick={() => goToPage("profile")}><span>👤</span> Profile</button>
                  <button className="menu-link" onClick={() => alert("Notifications will be available soon.")}><span>🔔</span> Notifications</button>
                  <button className="menu-link" onClick={() => alert("Offers will be available soon.")}><span>🎟️</span> Offers</button>
                  <button className="menu-link" onClick={() => alert("Help & Support will be available soon.")}><span>❓</span> Help & Support</button>
                  <button className="menu-link" onClick={() => alert("Settings will be available soon.")}><span>⚙️</span> Settings</button>
                </div>
                <button className="logout-link" onClick={() => goToPage("login")}><span>🚪</span> Logout</button>
              </aside>
            </div>
          )}
        </div>
      )}

      {/* ================= WASHING ================= */}

      {page === "washing" &&
        renderServicePage("Washing", "🧺")}


      {/* ================= IRONING ================= */}

      {page === "ironing" &&
        renderServicePage("Ironing", "👔")}


      {/* ================= STARCHING ================= */}

      {page === "starching" &&
        renderServicePage("Starching", "✨")}


      {/* ================= DRY CLEANING ================= */}

      {page === "dryCleaning" &&
        renderServicePage("Dry Cleaning", "🧥")}


      {/* ================= CART ================= */}

      {page === "cart" && (
        <div className="home-page">

          <h1>🛒 Your Cart</h1>

          {cart.length === 0 ? (

            <div className="cart-total">

              <h2>Your cart is empty</h2>

              <button
                className="login-button"
                onClick={() => setPage("home")}
              >
                ← Select Services
              </button>

            </div>

          ) : (

            <>

              {cart.map((item, index) => (

                <div
                  key={index}
                  className="cart-item"
                >

                  <h2>
                    {item.service}
                  </h2>


                  {/* SHIRT */}
                  {item.quantities.shirt > 0 && (
                    <div>

                      <p>
                        👔 Shirt — ₹5 ×{" "}
                        {item.quantities.shirt}
                        {" = ₹"}
                        {5 * item.quantities.shirt}
                      </p>

                      <button
                        onClick={() =>
                          updateCartQuantity(
                            index,
                            "shirt",
                            -1
                          )
                        }
                      >
                        −
                      </button>

                      <span>
                        {" "}
                        {item.quantities.shirt}{" "}
                      </span>

                      <button
                        onClick={() =>
                          updateCartQuantity(
                            index,
                            "shirt",
                            1
                          )
                        }
                      >
                        +
                      </button>

                    </div>
                  )}


                  {/* PANTS */}
                  {item.quantities.pants > 0 && (
                    <div>

                      <p>
                        👖 Pants — ₹7 ×{" "}
                        {item.quantities.pants}
                        {" = ₹"}
                        {7 * item.quantities.pants}
                      </p>

                      <button
                        onClick={() =>
                          updateCartQuantity(
                            index,
                            "pants",
                            -1
                          )
                        }
                      >
                        −
                      </button>

                      <span>
                        {" "}
                        {item.quantities.pants}{" "}
                      </span>

                      <button
                        onClick={() =>
                          updateCartQuantity(
                            index,
                            "pants",
                            1
                          )
                        }
                      >
                        +
                      </button>

                    </div>
                  )}


                  {/* KURTI */}
                  {item.quantities.kurti > 0 && (
                    <div>

                      <p>
                        👗 Kurti — ₹6 ×{" "}
                        {item.quantities.kurti}
                        {" = ₹"}
                        {6 * item.quantities.kurti}
                      </p>

                      <button
                        onClick={() =>
                          updateCartQuantity(
                            index,
                            "kurti",
                            -1
                          )
                        }
                      >
                        −
                      </button>

                      <span>
                        {" "}
                        {item.quantities.kurti}{" "}
                      </span>

                      <button
                        onClick={() =>
                          updateCartQuantity(
                            index,
                            "kurti",
                            1
                          )
                        }
                      >
                        +
                      </button>

                    </div>
                  )}


                  {/* KIDS WEAR */}
                  {item.quantities.kidsWear > 0 && (
                    <div>

                      <p>
                        🧒 Kids Wear — ₹4 ×{" "}
                        {item.quantities.kidsWear}
                        {" = ₹"}
                        {4 * item.quantities.kidsWear}
                      </p>

                      <button
                        onClick={() =>
                          updateCartQuantity(
                            index,
                            "kidsWear",
                            -1
                          )
                        }
                      >
                        −
                      </button>

                      <span>
                        {" "}
                        {item.quantities.kidsWear}{" "}
                      </span>

                      <button
                        onClick={() =>
                          updateCartQuantity(
                            index,
                            "kidsWear",
                            1
                          )
                        }
                      >
                        +
                      </button>

                    </div>
                  )}

                </div>

              ))}


              {/* GRAND TOTAL */}
              <div className="cart-total">

                <h2>
                  Grand Total: ₹{getCartTotal()}
                </h2>

              </div>


              {/* ADD MORE SERVICES */}
              <button
                className="login-button"
                onClick={() => setPage("home")}
              >
                + Add More Services
              </button>


              {/* PROCEED TO PICKUP */}
              <button
                className="login-button"
                onClick={() => setPage("pickup")}
              >
                Proceed → 
              </button>

            </>

          )}

        </div>
      )}


      {/* ================= PICKUP PAGE ================= */}

      {page === "pickup" && (
        <div className="login-page">

          <div className="login-card">

            <h1>📦 Schedule Pickup</h1>

            <p>
              Enter your pickup details
            </p>


            {/* ADDRESS */}
            <input
              type="text"
              placeholder="Pickup Address"
              value={pickupDetails.address}
              onChange={(e) =>
                setPickupDetails({
                  ...pickupDetails,
                  address: e.target.value
                })
              }
            />


            {/* DATE */}
            <input
              type="date"
              value={pickupDetails.date}
              onChange={(e) =>
                setPickupDetails({
                  ...pickupDetails,
                  date: e.target.value
                })
              }
            />


            {/* TIME */}
            <input
              type="time"
              value={pickupDetails.time}
              onChange={(e) =>
                setPickupDetails({
                  ...pickupDetails,
                  time: e.target.value
                })
              }
            />


            {/* PHONE */}
            <input
              type="text"
              placeholder="Contact Number"
              value={pickupDetails.phone}
              onChange={(e) =>
                setPickupDetails({
                  ...pickupDetails,
                  phone: e.target.value
                })
              }
            />


            {/* CONFIRM */}
            <button
              className="login-button"
              onClick={() => {

                if (
                  !pickupDetails.address ||
                  !pickupDetails.date ||
                  !pickupDetails.time ||
                  !pickupDetails.phone
                ) {
                  alert(
                    "Please fill all pickup details."
                  );
                  return;
                }

                const newOrder = {
                  id: `VM${Date.now().toString().slice(-6)}`,
                  cart: [...cart],
                  total: getCartTotal(),
                  address: pickupDetails.address,
                  date: pickupDetails.date,
                  time: pickupDetails.time,
                  phone: pickupDetails.phone,
                  status: "Processing"
                };

                setOrders((previousOrders) => [newOrder, ...previousOrders]);
                setPage("confirmation");

              }}
            >
              Confirm Pickup ✓
            </button>


            {/* BACK */}
            <button
              className="login-button"
              onClick={() => setPage("cart")}
            >
              ← Back to Cart
            </button>

          </div>

        </div>
      )}


      {/* ================= ORDER CONFIRMATION ================= */}

      {page === "confirmation" && (
        <div className="login-page">

          <div className="login-card">

            <h1>🎉 Order Confirmed!</h1>

            <p>
              Your laundry pickup has been scheduled successfully.
            </p>


            <div className="cart-total">

              <h3>📍 Pickup Address</h3>

              <p>
                {pickupDetails.address}
              </p>


              <h3>📅 Pickup Date</h3>

              <p>
                {pickupDetails.date}
              </p>


              <h3>⏰ Pickup Time</h3>

              <p>
                {pickupDetails.time}
              </p>


              <h3>📱 Contact Number</h3>

              <p>
                {pickupDetails.phone}
              </p>


              <h2>
                💰 Total: ₹{getCartTotal()}
              </h2>

            </div>


            <button
              className="login-button"
              onClick={() => {
                setCart([]);
                resetQuantities();

                setPickupDetails({
                  address: "",
                  date: "",
                  time: "",
                  phone: ""
                });

                setPage("home");
              }}
            >
              Back to Home
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default App;