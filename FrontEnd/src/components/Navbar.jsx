import formatPrice from '../helpers/formatPrice';

const Navbar = () => {
  const total = 25000;
  const token = false;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <div className="container-fluid d-flex align-items-center">

        {/* Logo y botones juntos */}
        <div className="d-flex align-items-center gap-2">
          <span className="navbar-brand mb-0">🍕 Mamma Mía</span>
          <button className="btn btn-outline-light">Home</button>

          {token ? (
            <>
              <button className="btn btn-outline-light">🔓 Profile</button>
              <button className="btn btn-outline-light">🔒 Logout</button>
            </>
          ) : (
            <>
              <button className="btn btn-outline-light">🔐 Login</button>
              <button className="btn btn-outline-light">🔐 Register</button>
            </>
          )}
        </div>

        {/* Carrito a la derecha */}
        <button className="btn btn-warning ms-auto">🛒 Total: ${formatPrice(total)}</button>

      </div>
    </nav>
  );
};

export default Navbar;
