import './App.css'

function App() {

  return (
    <>
  <h1>Customers</h1>

  <table border="1" cellpadding="8" cellspacing="0">
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Email</th>
        <th>Phone</th>
        <th>City</th>
        <th>Joined</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>1</td>
        <td>Yashfi</td>
        <td>yashfi@example.com</td>
        <td>+8801712345678</td>
        <td>Dhaka</td>
        <td>2025-01-10</td>
      </tr>
      <tr>
        <td>2</td>
        <td>Rafi Ahmed</td>
        <td>rafi@example.com</td>
        <td>+8801718765432</td>
        <td>Chittagong</td>
        <td>2024-11-22</td>
      </tr>
      <tr>
        <td>3</td>
        <td>Ahnaf</td>
        <td>ahnaf@example.com</td>
        <td>+8801912340000</td>
        <td>Dhaka</td>
        <td>2025-03-05</td>
      </tr>
    </tbody>
  </table>

    </>
  )
}

export default App
