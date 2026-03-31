interface DesktopComponentProps {
  name?: string;
  someOtherProp?: string;
}

export default function Component({ name }: DesktopComponentProps) {
  return `Desktop ${name}`;
}