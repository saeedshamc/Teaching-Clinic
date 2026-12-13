# پاسخ تمرین‌های جلسه ۷۱

1. TcpListener = server-side accept؛ TcpClient = client-side connect
2. TCP = reliable, ordered؛ UDP = fast, connectionless
3. Real-time، custom protocols، high-performance
4. Server: AcceptTcpClientAsync → ReadAsync → WriteAsync؛ Client: ConnectAsync → WriteAsync → ReadAsync
5. `var udp = new UdpClient(); await udp.SendAsync(data, data.Length, "host", port);`
6. List<TcpClient> + broadcast loop
