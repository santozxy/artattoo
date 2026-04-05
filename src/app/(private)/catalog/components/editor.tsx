"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { updateCatalog } from "@/domains/catalog/actions";
import {
  DEFAULT_APPEARANCE,
  DEFAULT_CTA_SETTINGS,
  DEFAULT_GALLERY_SETTINGS,
  DEFAULT_HERO_SETTINGS,
  DEFAULT_SECTIONS,
  DEFAULT_SOCIAL_LINKS,
  type CatalogSettings,
  type CatalogSettingsForm,
} from "@/domains/catalog/types";
import type { User } from "@/domains/user/types";
import { useServerAction } from "@/hooks/use-server-action";
import {
  ExternalLinkIcon,
  EyeIcon,
  LayoutIcon,
  PaletteIcon,
  SaveIcon,
  Settings2Icon,
  ShareIcon,
} from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { AppearanceTab } from "./tabs/appearance";
import { ContentTab } from "./tabs/content";
import { SectionsTab } from "./tabs/sections";
import { SeoTab } from "./tabs/seo";

interface CatalogEditorProps {
  user: User;
  initialSettings: CatalogSettings;
}

export function CatalogEditor({ user, initialSettings }: CatalogEditorProps) {
  const { mutateAsync, isPending } = useServerAction<
    CatalogSettingsForm,
    CatalogSettings
  >({
    mutationFn: updateCatalog,
    onSuccess: (data) => {
      if (data.data) {
        reset({
          appearance: data.data.appearance,
          sections: data.data.sections,
          hero: data.data.hero,
          gallery: data.data.gallery,
          workImages: data.data.workImages,
          cta: data.data.cta,
          socialLinks: data.data.socialLinks,
          seoTitle: data.data.seoTitle,
          seoDescription: data.data.seoDescription,
        });
      }
    },
  });

  const {
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { isDirty, isSubmitting },
  } = useForm<CatalogSettingsForm>({
    defaultValues: {
      appearance: initialSettings.appearance || DEFAULT_APPEARANCE,
      sections: initialSettings.sections || DEFAULT_SECTIONS,
      hero: initialSettings.hero || DEFAULT_HERO_SETTINGS,
      gallery: initialSettings.gallery || DEFAULT_GALLERY_SETTINGS,
      workImages: initialSettings.workImages || [],
      cta: initialSettings.cta || DEFAULT_CTA_SETTINGS,
      socialLinks: initialSettings.socialLinks || DEFAULT_SOCIAL_LINKS,
      seoTitle: initialSettings.seoTitle || null,
      seoDescription: initialSettings.seoDescription || null,
    },
  });

  const catalogUrl = `/${user.studio.slug}`;

  const onSubmit = async (data: CatalogSettingsForm) => {
    await mutateAsync(data);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-border/70 shadow-sm">
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <CardTitle className="text-xl">Landing Page</CardTitle>
              <CardDescription>
                Configure sua página pública para atrair novos clientes
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" asChild>
                <Link href={catalogUrl} target="_blank">
                  <EyeIcon className="mr-1.5 size-4" />
                  Visualizar
                </Link>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  navigator.clipboard.writeText(
                    `${window.location.origin}${catalogUrl}`
                  );
                }}
              >
                <ShareIcon className="mr-1.5 size-4" />
                Copiar link
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Editor */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <Card className="border-border/70 shadow-sm">
          <CardContent className="p-0">
            <Tabs defaultValue="appearance" className="w-full">
              <div className="border-b border-border/70 px-4 pt-4">
                <TabsList className="h-auto w-full justify-start gap-1 bg-transparent p-0">
                  <TabsTrigger
                    value="appearance"
                    className="rounded-b-none border-b-2 border-transparent px-4 py-2.5 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                  >
                    <PaletteIcon className="mr-1.5 size-4" />
                    Aparência
                  </TabsTrigger>
                  <TabsTrigger
                    value="sections"
                    className="rounded-b-none border-b-2 border-transparent px-4 py-2.5 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                  >
                    <LayoutIcon className="mr-1.5 size-4" />
                    Seções
                  </TabsTrigger>
                  <TabsTrigger
                    value="content"
                    className="rounded-b-none border-b-2 border-transparent px-4 py-2.5 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                  >
                    <Settings2Icon className="mr-1.5 size-4" />
                    Conteúdo
                  </TabsTrigger>
                  <TabsTrigger
                    value="seo"
                    className="rounded-b-none border-b-2 border-transparent px-4 py-2.5 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                  >
                    <ExternalLinkIcon className="mr-1.5 size-4" />
                    SEO
                  </TabsTrigger>
                </TabsList>
              </div>

              <div className="p-6">
                <TabsContent value="appearance" className="m-0">
                  <AppearanceTab control={control} />
                </TabsContent>

                <TabsContent value="sections" className="m-0">
                  <SectionsTab control={control} watch={watch} setValue={setValue} />
                </TabsContent>

                <TabsContent value="content" className="m-0">
                  <ContentTab control={control} />
                </TabsContent>

                <TabsContent value="seo" className="m-0">
                  <SeoTab control={control} slug={user.studio.slug} />
                </TabsContent>
              </div>
            </Tabs>
          </CardContent>
        </Card>

        {/* Save Button */}
        {isDirty && (
          <div className="fixed bottom-6 right-6 z-50">
            <Button
              type="submit"
              size="lg"
              loading={isSubmitting || isPending}
              disabled={isSubmitting || isPending}
              className="shadow-lg"
            >
              <SaveIcon className="mr-2 size-4" />
              {isSubmitting || isPending ? "Salvando..." : "Salvar alterações"}
            </Button>
          </div>
        )}
      </form>
    </div>
  );
}
