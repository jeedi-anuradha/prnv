import { useNavigate } from "react-router-dom";

export default function LandingPage() {
    const navigate=useNavigate()
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="text-center max-w-md">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Home Services
        </h1>
        <p className="text-gray-600 mb-8">
          Book trusted technicians for plumbing, electrical, cleaning, and more.
        </p>
        
        <div className="grid grid-cols-2 gap-3 mb-8">
          <div className="p-4 border rounded-lg text-center">
            <div className="text-2xl mb-2">🚰</div>
            <p>Plumbing</p>
          </div>
          <div className="p-4 border rounded-lg text-center">
            <div className="text-2xl mb-2">⚡</div>
            <p>Electrical</p>
          </div>
          <div className="p-4 border rounded-lg text-center">
            <div className="text-2xl mb-2">🧹</div>
            <p>Cleaning</p>
          </div>
          <div className="p-4 border rounded-lg text-center">
            <div className="text-2xl mb-2">🔨</div>
            <p>Carpentry</p>
          </div>
        </div>

        <button className="w-full py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700" onClick={()=>navigate('/login')}>
          Book Service Now
        </button>
      </div>
    </div>
  );
}