export default function FormInput({ label, register, name, type="text", placeholder, error }) {
  return (
    <div className="mb-3">
      <label className="form-label">{label}</label>
      <input 
        type={type} 
        {...register(name)} 
        placeholder={placeholder} 
        className={`form-control ${error ? 'is-invalid' : ''}`} 
      />
      {error && <p className="text-danger">{error.message}</p>}
    </div>
  );
}