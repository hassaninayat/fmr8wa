import { FC } from "react";
import { Avatar as RadixAvatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface AvatarProps {
  src?: string;
  alt?: string;
  fallback?: string;
  name?: string;
  description?: string;
  onClick?: () => void;
}

const Avatar: FC<AvatarProps> = ({ src, alt, fallback, name, description, onClick }) => {
  return (
    <Card className="flex items-center p-4 bg-white shadow-md rounded-lg hover:shadow-lg transition-shadow duration-300 ease-in-out">
      <RadixAvatar className="flex-shrink-0 mr-4">
        <AvatarImage src={src} alt={alt} className="w-16 h-16 rounded-full" />
        <AvatarFallback className="flex items-center justify-center w-16 h-16 rounded-full bg-yellow-500 text-white">
          {fallback}
        </AvatarFallback>
      </RadixAvatar>
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      {onClick && (
        <Button onClick={onClick} className="ml-4 bg-yellow-500 text-white hover:bg-yellow-600">
          Contact
        </Button>
      )}
    </Card>
  );
};

export default Avatar;