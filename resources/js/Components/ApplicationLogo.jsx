export default function ApplicationLogo({ className = '', alt = 'SUCKS logo', ...props }) {
    return <img src="/images/logo/sucks.jpeg" alt={alt} className={className} {...props} />;
}
