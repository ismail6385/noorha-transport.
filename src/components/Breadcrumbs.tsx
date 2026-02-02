import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
    label: string;
    href?: string;
}

export default function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
    return (
        <nav className="flex items-center text-sm text-zinc-500 mb-8 overflow-x-auto whitespace-nowrap pb-2">
            <Link href="/" className="flex items-center hover:text-vermilion transition-colors">
                <Home className="h-4 w-4" />
            </Link>
            {items.map((item, index) => (
                <div key={index} className="flex items-center">
                    <ChevronRight className="h-4 w-4 mx-2 text-zinc-400" />
                    {item.href ? (
                        <Link href={item.href} className="hover:text-vermilion transition-colors font-medium">
                            {item.label}
                        </Link>
                    ) : (
                        <span className="font-semibold text-zinc-900">{item.label}</span>
                    )}
                </div>
            ))}
        </nav>
    );
}
