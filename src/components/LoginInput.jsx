import { Link } from "react-router-dom";

const LoginInput = ({ locale,form, onFormChange, onLoginHandler }) => {

  return (
    <section className="login-page">
      <h1>{locale === 'id' ? 'Masuk ke Akun Anda' : 'Login to Your Account'}</h1>

      <div className="input-login">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          value={form.email}
          onChange={onFormChange}
        />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          value={form.password}
          onChange={onFormChange}
        />

        <button type="button" onClick={onLoginHandler}>
          Login
        </button>
      </div>

      <p>
        {locale === 'id' ? 'Belum punya akun?' : 'Don\'t have an account?'} <Link to="/register">{locale === 'id' ? 'Daftar di sini' : 'Register here'}</Link>
      </p>
    </section>
  );
};

export default LoginInput;
