import "./Form.css"


function Form() {
  return (
    <form>
      <h2>Cadastro</h2>

      <label>
        Nome:
        <input type="text" name="nome" placeholder="Digite seu nome" />
      </label>

      <br /><br />

      <label>
        Email:
        <input type="email" name="email" placeholder="Digite seu email" />
      </label>

      <br /><br />

      <label>
        Idade:
        <input type="number" name="idade" placeholder="Digite sua idade" />
      </label>

      <br /><br />

      <button type="submit">Enviar</button>
    </form>
  )
}

export default Form