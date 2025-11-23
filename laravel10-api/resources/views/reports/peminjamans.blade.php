<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>Laporan Peminjaman</title>
  <style>
    body { font-family: DejaVu Sans, sans-serif; font-size: 12px; }
    h2 { margin: 0 0 10px; }
    table { width: 100%; border-collapse: collapse; }
    th, td { border: 1px solid #555; padding: 6px; text-align: left; }
    th { background: #efefef; }
    .meta { margin-bottom: 10px; }
  </style>
</head>
<body>
  <h2>Laporan Peminjaman</h2>
  <div class="meta">
    <div>Periode:
      {{ $from ? $from : '—' }} s/d {{ $to ? $to : '—' }}
      @if($status) | Status: {{ $status }} @endif
    </div>
    <div>Generated: {{ now()->format('Y-m-d H:i') }}</div>
  </div>

  <table>
    <thead>
      <tr>
        <th>Buku</th>
        <th>Siswa</th>
        <th>Tanggal Peminjaman</th>
        <th>Tanggal Pengembalian</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      @forelse($data as $row)
      <tr>
        <td>{{ optional($row->buku)->judul ?? '-' }}</td>
        <td>{{ optional($row->siswa)->name ?? '-' }}</td>
        <td>{{ $row->tanggal_peminjaman }}</td>
        <td>{{ $row->tanggal_pengembalian }}</td>
        <td>{{ $row->status }}</td>
      </tr>
      @empty
      <tr><td colspan="5" style="text-align:center;">Tidak ada data</td></tr>
      @endforelse
    </tbody>
  </table>
</body>
</html>
