import React from 'react'

export default function Footer() {
    return (
        <footer className="bg-dark text-light text-center py-2 fixed-bottom">
            <p className="mb-0">
                © {new Date().getFullYear()} Todo App | Made with React ❤️
            </p>
        </footer>
    );
}
