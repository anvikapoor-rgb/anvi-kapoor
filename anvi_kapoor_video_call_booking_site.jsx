export default function AnviKapoorWebsite() {
  const showSuccess = () => {
    const success = document.getElementById('success-box');
    if (success) {
      success.style.display = 'block';
      success.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-zinc-900 rounded-3xl shadow-2xl p-8 border border-zinc-800">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto rounded-full bg-zinc-800 flex items-center justify-center text-3xl font-bold border-4 border-emerald-400">
            AK
          </div>

          <h1 className="text-4xl font-bold mt-5">Anvi Kapoor</h1>
          <p className="text-zinc-400 mt-2 text-sm">
            Private Video Call Booking
          </p>
        </div>

        <button
          className="w-full mt-8 bg-emerald-400 text-black font-bold py-4 rounded-2xl text-lg hover:bg-white transition"
          onClick={() => {
            const section = document.getElementById('booking-section');
            if (section) {
              section.style.display = 'block';
              section.scrollIntoView({ behavior: 'smooth' });
            }
          }}
        >
          Call Me
        </button>

        <div id="booking-section" className="hidden mt-8">
          <h2 className="text-xl font-semibold mb-5">Choose Your Session</h2>

          <div className="space-y-4">
            <label className="block bg-zinc-800 border border-zinc-700 rounded-2xl p-5 cursor-pointer hover:border-emerald-400 transition">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold">5 Minutes</h3>
                  <p className="text-zinc-400 text-sm mt-1">Quick private call session</p>
                </div>
                <div className="text-emerald-400 font-bold text-xl">₹39</div>
              </div>
              <input type="radio" name="plan" className="mt-4" defaultChecked />
            </label>

            <label className="block bg-zinc-800 border border-zinc-700 rounded-2xl p-5 cursor-pointer hover:border-emerald-400 transition">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold">10 Minutes</h3>
                  <p className="text-zinc-400 text-sm mt-1">Extended private session</p>
                </div>
                <div className="text-emerald-400 font-bold text-xl">₹49</div>
              </div>
              <input type="radio" name="plan" className="mt-4" />
            </label>

            <label className="block bg-zinc-800 border border-zinc-700 rounded-2xl p-5 cursor-pointer hover:border-emerald-400 transition">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold">20 Minutes</h3>
                  <p className="text-zinc-400 text-sm mt-1">Premium long session</p>
                </div>
                <div className="text-emerald-400 font-bold text-xl">₹69</div>
              </div>
              <input type="radio" name="plan" className="mt-4" />
            </label>
          </div>

          <div className="mt-8">
            <label className="block text-sm text-zinc-300 mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-emerald-400"
            />

            <label className="block text-sm text-zinc-300 mb-2 mt-5">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-emerald-400"
            />
          </div>

          <div className="mt-6 bg-zinc-800 border border-zinc-700 rounded-2xl p-5 max-h-52 overflow-y-auto text-sm leading-7 text-zinc-300">
            <h3 className="font-bold text-white mb-3 text-base">
              Terms & Conditions
            </h3>

            <p>
              By proceeding with this booking, you acknowledge and agree that all video call sessions are subject to availability and scheduling confirmation.
            </p>

            <p className="mt-4">
              Following successful payment, the creator may currently be attending another scheduled session and may contact you within approximately 30 minutes.
            </p>

            <p className="mt-4">
              All completed bookings are considered final and non-refundable once payment has been processed.
            </p>

            <p className="mt-4">
              Users are expected to maintain respectful and appropriate conduct during all interactions. Any abusive, offensive, or inappropriate behavior may result in immediate termination of the session without refund.
            </p>

            <p className="mt-4">
              By using this platform, you confirm that the information provided is accurate and that you are legally authorized to complete online transactions.
            </p>

            <p className="mt-4">
              Please note that a portion of every payment received through this platform will be donated to charitable and community support initiatives.
            </p>
          </div>

          <div className="flex items-start gap-3 mt-5 text-sm text-zinc-300">
            <input type="checkbox" className="mt-1" required />
            <p>I agree to the Terms & Conditions.</p>
          </div>

          <button
            className="w-full mt-7 bg-emerald-400 text-black font-bold py-4 rounded-2xl text-lg hover:bg-white transition"
            onClick={showSuccess}
          >
            Proceed To Payment
          </button>

          <div
            id="success-box"
            className="hidden mt-8 bg-zinc-800 border border-emerald-400 rounded-2xl p-6 text-center"
          >
            <h2 className="text-2xl font-bold text-emerald-400">
              Payment Successful
            </h2>

            <p className="text-zinc-300 mt-4 leading-7">
              I am currently on another video call session.
              <br />
              I will contact you within approximately 30 minutes.
            </p>

            <p className="text-zinc-500 text-sm mt-5">
              Thank you for your support ❤️
            </p>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-zinc-500">
          Designed for Anvi Kapoor
        </div>
      </div>
    </div>
  );
}
