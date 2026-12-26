const D = {
  home: 'M4 11 12 4l8 7v9h-5.500v-6h-5v6H4z',
  layers: 'M12 3 21 8l-9 5-9-5zM3.500 12.200 12 17l8.500-4.800M3.500 16.200 12 21l8.500-4.800',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M13.500 5l-3 14',
  work: 'M4 8h16v11.500H4zM9 8V5h6v3M4 13h16M12 12v2.500',
  mail: 'M3.500 6h17v12.500h-17zM4 7l8 6 8-6',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  down: 'M12 4v11M7.500 11 12 15.500 16.500 11M5 20h14',
  phone: 'M7 2.800h10v18.400H7zM11 18.300h2',
  call: 'M6.500 3.500 9.500 8 7.600 10.200a13 13 0 0 0 6.200 6.200L16 14.500l4.500 3-1.300 3C11 21.500 2.500 13 3.500 4.800z',
  chat: 'M12 3.500a8.500 8.500 0 0 0-7.300 12.800L3.500 20.500l4.300-1.100A8.500 8.500 0 1 0 12 3.500zM8.500 10.500h7M8.500 14h4.500',
  back: 'M14.500 5 8 12l6.500 7',
  next: 'M9.500 5 16 12l-6.500 7',
  share: 'M12 15V4M8 7.500 12 3.500l4 4M6 11H5v9.500h14V11h-1',
  pin: 'M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21zM12 7.500v4M10 9.500h4'
}
export type IconName = keyof typeof D

export default function Icon({ name, size = 22, fill }: { name: IconName; size?: number; fill?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={D[name]} />
    </svg>
  )
}
