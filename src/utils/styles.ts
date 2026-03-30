export enum ArtistStyle {
  street = "street",
  graffiti = "graffiti",
  oldSchool = "oldSchool",
  blackwork = "blackwork",
  realism = "realism",
  fineLine = "fineLine",
  geometric = "geometric",
  oriental = "oriental",
  lettering = "lettering",
  tribal = "tribal",
}

export const styleLabel = {
  [ArtistStyle.street]: "Street",
  [ArtistStyle.graffiti]: "Graffiti",
  [ArtistStyle.oldSchool]: "Old School",
  [ArtistStyle.blackwork]: "Blackwork",
  [ArtistStyle.realism]: "Realismo",
  [ArtistStyle.fineLine]: "Fine Line",
  [ArtistStyle.geometric]: "Geométrico",
  [ArtistStyle.oriental]: "Oriental",
  [ArtistStyle.lettering]: "Lettering",
  [ArtistStyle.tribal]: "Tribal",
};

export const styles = [
  { name: styleLabel[ArtistStyle.street], id: ArtistStyle.street },
  { name: styleLabel[ArtistStyle.graffiti], id: ArtistStyle.graffiti },
  { name: styleLabel[ArtistStyle.oldSchool], id: ArtistStyle.oldSchool },
  { name: styleLabel[ArtistStyle.blackwork], id: ArtistStyle.blackwork },
  { name: styleLabel[ArtistStyle.realism], id: ArtistStyle.realism },
  { name: styleLabel[ArtistStyle.fineLine], id: ArtistStyle.fineLine },
  { name: styleLabel[ArtistStyle.geometric], id: ArtistStyle.geometric },
  { name: styleLabel[ArtistStyle.oriental], id: ArtistStyle.oriental },
  { name: styleLabel[ArtistStyle.lettering], id: ArtistStyle.lettering },
  { name: styleLabel[ArtistStyle.tribal], id: ArtistStyle.tribal },
];
