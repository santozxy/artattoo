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

interface RedirectCardProps {
  title: string;
  description: string;
  status: "success" | "error";
  redirect: string;
  time?: number;
}

export function RedirectCard({
  title,
  description,
  status,
  redirect,
  time = 5,
}: RedirectCardProps) {
  const totalSteps = time * 10;
  const [progress, setProgress] = useState(totalSteps);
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
      router.push(redirect);
    }

    return () => clearInterval(timer);
  }, [progress, redirect, router]);

  const secondsRemaining = Math.ceil(progress / 10);

  return (
    <div className="fixed inset-0 bg-linear-to-br from-primary/5 via-background to-background backdrop-blur-sm z-40 flex items-center justify-center">
      <Card className="w-full max-w-lg border shadow-lg transition-all duration-300 ease-in-out hover:shadow-xl z-99">
        <CardHeader className="justify-center flex flex-col gap-4">
          <div className="relative flex justify-center items-center mx-auto">
            {status === "success" ? (
              <>
                <CheckCircle className="w-16 h-16 text-success" />
                <div className="absolute w-14 h-16 rounded-full bg-green-100 animate-ping opacity-10" />
              </>
            ) : (
              <>
                <XCircle className="w-16 h-16 text-destructive" />
                <div className="absolute w-14 h-16 rounded-full bg-red-100 animate-ping opacity-10" />
              </>
            )}
          </div>
          <CardTitle className="text-center w-full">{title}</CardTitle>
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
                  {secondsRemaining}s
                </span>
              </div>
            </div>
            <Progress value={(progress / totalSteps) * 100} className="mt-2" />
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
