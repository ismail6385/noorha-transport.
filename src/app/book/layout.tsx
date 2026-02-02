import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Book Taxi Online | Taxi Booking in Dammam, Khobar | Noorha Transport",
    description: "Book taxi online in Dammam, Khobar, Jubail. Easy online taxi booking for airport transfers, Bahrain trips, and intercity rides. Reserve your cab now!",
    keywords: "book taxi online, taxi booking, book cab online, online taxi booking, taxi reservation, book a taxi, book a cab",
};

export default function BookLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
