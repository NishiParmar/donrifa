import Link from "next/link";

const CustomLink = props => {
  const { href, as, prefetch,fromorder, className = "" } = props;
  return (
    <Link href={href}  passHref as={as} prefetch={prefetch || false}>
      <a className={`${fromorder ? "" :"w-100"} ${className}`} style={{ textDecoration: 'none', color: 'initial' }}>
        {props.children}
      </a> 
    </Link>
  );
};

export default CustomLink;
