import React, { useState } from 'react';
import { motion } from 'framer-motion';

const RegistrationPage = () => {
    const [status, setStatus] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        const data = new FormData(form);

        // Web3Forms Access Key
        data.append("access_key", "ddc72270-be63-4b6c-936a-74500926c9c6");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: data
        });

        const result = await response.json();

        if (result.success) {
            setStatus("SUCCESS");
            form.reset();
        } else {
            setStatus("ERROR");
        }
    };

    return (
        <div className="min-h-screen pt-24 px-4 bg-[url('https://images.unsplash.com/photo-1533561052669-829930a0565e?q=80&w=2060&auto=format&fit=crop')] bg-cover bg-fixed">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative max-w-2xl mx-auto bg-black/60 border border-white/10 p-8 rounded-2xl shadow-2xl"
            >
                <h2 className="text-4xl font-bold text-center mb-8 text-gradient">TEAM REGISTRATION</h2>

                {status === "SUCCESS" ? (
                    <div className="text-center py-12">
                        <h3 className="text-2xl text-green-500 font-bold mb-4">Registration Successful!</h3>
                        <p className="text-gray-300">Get ready for the battle. We will contact you shortly.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <InputGroup label="Team Name" name="teamName" required />
                            <InputGroup label="WhatsApp Number" name="whatsapp" type="tel" required />
                            <InputGroup label="Email Address" name="email" type="email" required />
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-xl font-semibold text-gray-300 border-b border-white/10 pb-2">Squad Details</h3>
                            <InputGroup label="Player 1 (Leader) Name & ID" name="player1" required />
                            <InputGroup label="Player 2 Name & ID" name="player2" required />
                            <InputGroup label="Player 3 Name & ID" name="player3" required />
                            <InputGroup label="Player 4 Name & ID" name="player4" required />
                            <InputGroup label="Substitute (Optional)" name="substitute" />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold py-4 rounded-lg hover:opacity-90 transition-opacity mt-8"
                        >
                            SUBMIT REGISTRATION
                        </button>

                        {status === "ERROR" && (
                            <p className="text-red-500 text-center mt-4">Something went wrong. Please try again.</p>
                        )}
                    </form>
                )}
            </motion.div>
        </div>
    );
};

const InputGroup = ({ label, name, type = "text", required = false }) => (
    <div>
        <label className="block text-sm font-medium text-gray-400 mb-1">{label}</label>
        <input
            type={type}
            name={name}
            required={required}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors"
            placeholder={`Enter ${label}`}
        />
    </div>
);

export default RegistrationPage;
