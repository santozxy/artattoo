export function generateSlug(name: string) {
  return name
    .toLowerCase()                         
    .normalize('NFD')                       
    .replace(/[\u0300-\u036f]/g, '')        
    .replace(/[^a-z0-9\s-]/g, '')           
    .trim()                                 
    .replace(/\s+/g, '-')                   
    .replace(/-+/g, '-');                  
}



export function generateYears(reference: number, difference: number) {
  const years = [];
  for (let i = 0; i <= difference; i++) {
    years.push((reference + i).toString());
  }
  return years;
}

