export default function StudentRegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-green-300 via-teal-400 to-emerald-500">
      <div className="bg-white p-10 rounded-xl shadow-2xl max-w-md w-full">
        <h1 className="text-2xl font-bold mb-6 text-center">Student Registration</h1>

        <form className="space-y-4">
          <input type="text" placeholder="Full Name" className="w-full p-3 border rounded-lg"/>
          <input type="email" placeholder="Email" className="w-full p-3 border rounded-lg"/>
          <input type="password" placeholder="Password" className="w-full p-3 border rounded-lg"/>
          <input type="password" placeholder="Confirm Password" className="w-full p-3 border rounded-lg"/>

          <button className="w-full bg-gradient-to-r from-green-400 to-teal-500 text-white py-3 rounded-lg hover:opacity-90">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  )
}
