import Image, { ImageProps } from "next/image";
import logoPng from "../../app/flahybaseLogo.png";

type Props = Omit<ImageProps, "src" | "alt"> & {
  alt?: string;
};

export default function Logo({ alt = "Logo", ...props }: Props) {
  return <Image src={logoPng} alt={alt} placeholder="blur" {...props} />;
}
