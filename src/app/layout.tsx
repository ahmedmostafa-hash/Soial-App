'use client'
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import theme from "@/theme";
import { ThemeProvider } from "@mui/material/styles";
import Navbar from "./_components/Navbar/page";

import { Provider } from 'react-redux'
import { store } from "@/lib/store";
import { Box } from "@mui/material";



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
       <Provider store={store}>
         <AppRouterCacheProvider>
           <ThemeProvider theme={theme}>
            <Navbar/>
              <Box sx={{ mt: 5 }}>
  {children}
</Box>


           </ThemeProvider>
          

        </AppRouterCacheProvider>
     
       </Provider>
      </body>
    </html>
  );
}
