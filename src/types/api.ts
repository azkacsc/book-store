export type UserRole = "superadmin" | "karyawan";

export interface User {
  id: number;
  name: string;
  email: string;
  email_verified_at: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export interface Barang {
  id: number;
  kode_barang: string;
  nama_barang: string;
  harga: string;
  stok: number;
  gambar: string | null;
  created_at: string;
  updated_at: string;
  imgURL?: string;
}

export interface DetailTransaksi {
  id: number;
  transaksi_id: number;
  barang_id: number;
  harga: string;
  jumlah: number;
  subtotal: string;
  created_at: string;
  updated_at: string;
}

export interface Transaksi {
  id: number;
  nomor_transaksi: string;
  tanggal: string;
  total: string;
  created_at: string;
  updated_at: string;
  detail?: DetailTransaksi[];
}