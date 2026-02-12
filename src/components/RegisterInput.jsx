import { Link } from "react-router-dom";

const RegisterInput = ({ locale, form, onFormChange, onRegister }) => {

  return (
    <section className="register-page">
      <h1>{locale === 'id' ? 'Buat Akun Baru' : 'Create New Account'}</h1>

      <div className="input-register">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          value={form.name}
          onChange={onFormChange}
        />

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

        <label htmlFor="confirmPassword">Confirm Password</label>
        <input
          type="password"
          id="confirmPassword"
          value={form.confirmPassword}
          onChange={onFormChange}
        />

        <button type="button" onClick={onRegister}>
          Register
        </button>
      </div>

      <p>
        {locale === 'id' ? 'Sudah punya akun?' : 'Already have an account?'} <Link to="/">{locale === 'id' ? 'Login di sini' : 'Login here'}</Link>
      </p>
    </section>
  );
};

export default RegisterInput;
