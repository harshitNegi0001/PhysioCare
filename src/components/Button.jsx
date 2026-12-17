import { Link } from "react-router-dom";

export default function Button({
    children,
    to,
    variant = "primary",
    className = "",
    ...props
}) {
    const baseStyles =
        "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200 cursor-pointer";

    const variants = {
        primary: "bg-teal-600 text-white hover:bg-teal-700 shadow-sm hover:shadow",
        outline: "border border-teal-600 text-teal-600 hover:bg-teal-50",
        white: "bg-white text-teal-700 hover:bg-teal-50 shadow-sm",
    };

    const styles = `${baseStyles} ${variants[variant]} ${className}`;

    if (to) {
        return (
            <Link to={to} className={styles} {...props}>
                {children}
            </Link>
        );
    }

    return (
        <button className={styles} {...props}>
            {children}
        </button>
    );
}