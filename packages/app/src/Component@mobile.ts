interface MobileComponentProps {
  name?: string;
  otherProp?: number;
}

export default function Component({ otherProp }: MobileComponentProps) {
  return `Mobile ${otherProp}`;
}