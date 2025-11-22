import React from "react";
import { useParams } from "react-router";
import { staticPages } from "../data/StaticPage";

export default function StaticPage() {
    const { slug } = useParams();

    const page = staticPages[slug];

    if (!page) {
        return (
            <div className="max-w-3xl mx-auto py-20 text-center">
                <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
                <p className="text-gray-600 mt-4">The page you are looking for does not exist.</p>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto py-12 px-4">
            <h1 className="text-4xl font-bold mb-6">{page.title}</h1>

            <div
                className="prose max-w-none"
                dangerouslySetInnerHTML={{ __html: page.content }}
            />
        </div>
    );
}
