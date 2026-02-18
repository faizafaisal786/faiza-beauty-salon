"use client";

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
}

const ServiceCard = ({ icon, title, description }: ServiceCardProps) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
      <div className="p-8">
        <div className="flex items-center justify-center mb-4">
          <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center mr-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={icon}
              alt={title}
              className="w-6 h-6 object-contain"
            />
          </div>
          <h3 className="text-2xl font-bold text-pink-500">{title}</h3>
        </div>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
};

export default ServiceCard;
