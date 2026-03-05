"use client";

export default function SettingsPage() {
    return (
        <div className="max-w-4xl mx-auto pb-12 pt-4 px-4 sm:px-6 lg:px-8">

            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-extrabold" style={{ color: "var(--text)" }}>Settings</h1>
                <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>Manage all settings of admin panel here</p>
            </div>

            <form className="space-y-10">

                {/* API Keys */}
                <section>
                    <h2 className="text-sm font-extrabold mb-4" style={{ color: "var(--text)" }}>API Keys</h2>
                    <div className="space-y-4 max-w-lg">
                        <div>
                            <label className="block text-[13px] font-bold mb-2" style={{ color: "var(--text)" }}>API Key</label>
                            <input
                                type="text"
                                className="input-themed w-full px-4 py-3 rounded-lg text-[13px] shadow-sm font-semibold"
                            />
                        </div>
                    </div>
                </section>

                {/* Legal Policies */}
                <section>
                    <h2 className="text-sm font-extrabold mb-4" style={{ color: "var(--text)" }}>Legal Policies</h2>
                    <div className="space-y-4 max-w-lg">
                        <div>
                            <label className="block text-[13px] font-bold mb-2" style={{ color: "var(--text)" }}>Terms of Service URL</label>
                            <input
                                type="text"
                                className="input-themed w-full px-4 py-3 rounded-lg text-[13px] shadow-sm font-semibold"
                            />
                        </div>
                        <div>
                            <label className="block text-[13px] font-bold mb-2" style={{ color: "var(--text)" }}>Privacy Policy URL</label>
                            <input
                                type="text"
                                className="input-themed w-full px-4 py-3 rounded-lg text-[13px] shadow-sm font-semibold"
                            />
                        </div>
                    </div>
                </section>

                {/* Email Templates */}
                <section>
                    <h2 className="text-sm font-extrabold mb-4" style={{ color: "var(--text)" }}>Email Templates</h2>
                    <div className="space-y-4 max-w-lg">
                        <div>
                            <label className="block text-[13px] font-bold mb-2" style={{ color: "var(--text)" }}>Booking Confirmation Template</label>
                            <input
                                type="text"
                                className="input-themed w-full px-4 py-3 rounded-lg text-[13px] shadow-sm font-semibold"
                            />
                        </div>
                        <div>
                            <label className="block text-[13px] font-bold mb-2" style={{ color: "var(--text)" }}>Cancellation Template</label>
                            <input
                                type="text"
                                className="input-themed w-full px-4 py-3 rounded-lg text-[13px] shadow-sm font-semibold"
                            />
                        </div>
                    </div>
                </section>

                {/* Actions */}
                <div className="flex justify-end max-w-lg mt-8">
                    <button
                        type="button"
                        className="bg-[#0f2044] hover:bg-[#0a152e] dark:bg-white dark:hover:bg-gray-100 dark:text-[#0f2044] text-white px-8 py-2.5 rounded-lg text-xs font-bold transition-colors shadow-sm"
                    >
                        Save Changes
                    </button>
                </div>

            </form>
        </div>
    );
}
