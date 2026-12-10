import { describe,expect,it } from 'vitest';
import { flavors, people, rankingFor } from './data';
describe('Dados fornecidos da Liga Catso',()=>{
 it.each([['Jota',23,'Zero Sugar'],['Marina',17,'Mango Loco'],['Rafa',14,'Ultra White'],['Bia',9,'Ultra Strawberry Dreams'],['Léo',6,'Pacific Punch'],['Duda',3,'Ultra Violet']])('mantém o placar de %s',(name,count,favorite)=>{expect(people.find(p=>p.name===name)).toMatchObject({count,favorite});});
 it('mantém os 16 sabores no álbum',()=>{expect(flavors).toHaveLength(16);expect(flavors.filter(f=>f.owned>0)).toHaveLength(9);});
 it.each([['mango',237,147],['zero',14,142],['white',14,147],['green',170,156]])('mantém os valores por lata de %s',(id,kcal,caffeine)=>{expect(flavors.find(f=>f.id===id)).toMatchObject({kcal,caffeine});});
 it('mantém os dados informados no ranking mensal',()=>{expect(rankingFor('Mês').map(p=>p.count)).toEqual([23,17,14,9,6,3]);});
});
