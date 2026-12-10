import SvgIcon from "@mui/material/SvgIcon";

// El carné con su pinza: el ícono de la entrada del personal en la tienda.
export default function IconoCarne(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <path
        fillRule="evenodd"
        d="M10 1.5h4a1 1 0 0 1 1 1V4h2.5A2.5 2.5 0 0 1 20 6.5v14a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 20.5v-14A2.5 2.5 0 0 1 6.5 4H9V2.5a1 1 0 0 1 1-1ZM11 3.2v2.3h2V3.2ZM12 8.4a2.6 2.6 0 1 0 0 5.2a2.6 2.6 0 0 0 0-5.2ZM7.8 18.2h8.4c0-2-2-3.4-4.2-3.4s-4.2 1.4-4.2 3.4ZM8.5 19.6V21h7v-1.4Z"
      />
    </SvgIcon>
  );
}
