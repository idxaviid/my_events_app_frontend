import { SearchIcon } from "lucide-react";
import type { ChangeEventHandler } from "react";

export function SearchBar({
    value,
    onChange,
}: {
    value: string;
    onChange: ChangeEventHandler<HTMLInputElement>;
}) {
    return (
        <div className="border-b border-white/10 py-4">
            <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <SearchIcon className="h-4 w-4 text-slate-500" />
                </div>
                <input
                    type="text"
                    placeholder="Search users..."
                    className="w-full rounded-lg border border-white/10 bg-white/5 py-2 pl-10 pr-4 text-white placeholder-slate-500 backdrop-blur-sm transition-colors focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                    value={value}
                    onChange={onChange}
                />
            </div>
        </div>
    );
}