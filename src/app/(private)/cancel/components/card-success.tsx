"use client";

import { useState, useEffect } from "react";
import { CheckCircle, XCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useRouter } from "next/navigation";

type Props = {
  title: string;
  description: string;
  status: "success" | "error";
};

export function CardSuccess({ title, description, status }: Props) {
  const [progress, setProgress] = useState(100);
  const router = useRouter();

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) => {
        if (prevProgress <= 0) {
          clearInterval(timer);
          return 0;
        }
        return prevProgress - 1;
      });
    }, 100);

    if (progress <= 0) {
      router.push("/dashboard");
    }

    return () => clearInterval(timer);
  }, [progress, router]);

  return (
    <Card className="w-full max-w-lg border shadow-lg transition-all duration-300 ease-in-out hover:shadow-xl z-[99]">
      <CardHeader className="justify-center flex flex-col gap-4">
        <div className="relative flex justify-center">
          {status === "success" ? (
            <>
              <CheckCircle className="w-16 h-16 text-green-500" />
              <div className="absolute w-14 h-16 rounded-full bg-green-100 animate-ping opacity-10" />
            </>
          ) : (
            <>
              <XCircle className="w-16 h-16 text-red-500" />
              <div className="absolute w-14 h-16 rounded-full bg-red-100 animate-ping opacity-10" />
            </>
          )}
        </div>
        <CardTitle className="text-center">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-center text-muted-foreground">{description}</p>
      </CardContent>

      <CardFooter className="flex flex-col space-y-4">
        <div className="relative pt-1 w-full">
          <div className="flex items-center justify-between w-full">
            <div>
              <span className="text-xs font-semibold inline-block text-primary">
                Redirecionando...
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs font-semibold inline-block text-primary">
                {Math.ceil(progress / 10)}s
              </span>
            </div>
          </div>
          <Progress value={progress} className="mt-2" />
        </div>
      </CardFooter>
    </Card>
  );
}
