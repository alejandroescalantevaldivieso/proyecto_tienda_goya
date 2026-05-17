	--========================================
	--			CREACIÓN DE CARPETAS
	--========================================
	xp_Create_subdir'C:\BaseDatosSqlServer'
	Go
	xp_Create_subdir'C:\BaseDatosSqlServer\BDTienda'
	Go

	--========================================
	--		CREACIÓN DE ARCHIVOS Y GRUPOS
	--========================================	
	Create Database BDTienda
		On Primary
		(Name='TiendaDatosPrimary', FileName='C:\BaseDatosSqlServer\BDTienda\TiendaDatosPrimary.mdf',
			Size=50MB, MaxSize=100MB, FileGrowth=10MB),
		FileGroup Ventas
		(Name='TiendaVenta', FileName='C:\BaseDatosSqlServer\BDTienda\TiendaVenta.ndf',
			Size=50MB, MaxSize=100MB, FileGrowth=10MB),
		FileGroup Inventario
		(Name='TiendaInventario', FileName='C:\BaseDatosSqlServer\BDTienda\TiendaInventario.ndf',
			Size=50MB, MaxSize=100MB, FileGrowth=10MB),
		FileGroup Seguridad
		(Name='TiendaSeguridad', FileName='C:\BaseDatosSqlServer\BDTienda\TiendaSeguridad.ndf',
			Size=50MB, MaxSize=100MB, FileGrowth=10MB)
		Log ON
		(Name='TiendaLog', FileName='C:\BaseDatosSqlServer\BDTienda\TiendaLog.ldf',
			Size=10MB , MaxSize=UnLimited, FileGrowth=10MB)
		Go

	--========================================
	--		CREACION DE ESQUEMAS
	--========================================
	Use BDTienda
	Go
	Set DateFormat dmy
	Go

	Create Schema Venta
	Go
	Create Schema Inventario
	Go
	Create Schema Seguridad
	Go
	
	--========================================
	--	TABLA	EMPLEADO
	--========================================
	--EMP0001
	--EmpleadoTipoDocumento = Dni, Pasaporte,
	Create Table Seguridad.Empleado
	(
	EmpleadoCodigo nchar(7),
	EmpleadoNombre nvarchar(50) not null,
	EmpleadoApellidoPaterno nvarchar(50) not null,
	EmpleadoApellidoMaterno nvarchar(50) not null,
	NombreCompleto As EmpleadoNombre+' '+EmpleadoApellidoPaterno+' '+EmpleadoApellidoMaterno,
	EmpleadoFechaNacimiento Date not null,
	Edad As DateDiff(Year, EmpleadoFechaNacimiento, GetDate()),
	EmpleadoNumeroTelefono nchar(9) not null,
	EmpleadoCorreo nvarchar(50) not null,
	EmpleadoTipoDocumento nvarchar(20) not null,--Dni, Pasaporte, 
	EmpleadoNumeroDocumento nvarchar(12) not null,
	EmpleadoEstado char(1) Constraint EmpleadoEstadoDF Default 'A'
	Constraint EmpleadoPK Primary Key (EmpleadoCodigo),	
	Constraint EmpleadoFechaNacimientoCK Check (EmpleadoFechaNacimiento < GetDate()),	
	Constraint EmpleadoTipoDocumentoCK Check (EmpleadoTipoDocumento = 'Dni' Or EmpleadoTipoDocumento = 'Pasaporte')
	)
	Go

	--========================================
	--	TABLA	ROL
	--========================================
	--ROL0001
	Create Table Seguridad.Rol
	(
	RolCodigo nchar(7),
	RolNombre nchar(50) not null,
	RolDescripcion nvarchar(100) not null,
	RolEstado char(1) Constraint RolEstadoDF Default 'A'
	Constraint RolPK Primary Key (RolCodigo),
	Constraint RolNombreUQ Unique (RolNombre),
	Constraint RolEstadoCK Check (RolEstado='A' or RolEstado='I')
	)
	Go

	--========================================
	--	TABLA	USUARIO
	--========================================
	--USU0001
	Create Table Seguridad.Usuario
	(
	UsuarioCodigo nchar(7),
	UsuarioNombre nvarchar(50) not null,
	UsuarioContraseña nvarchar(50) not null,
	UsuarioEmpleadoCodigo nchar(7) not null,
	UsuarioRolCodigo nchar(7) not null,
	UsuarioEstado char(1) Constraint UsuarioEstadoDF Default 'A'
	Constraint UsuarioPK Primary Key (UsuarioCodigo),
	Constraint UsuarioEmpleadoFK Foreign Key (UsuarioEmpleadoCodigo) References Seguridad.Empleado (EmpleadoCodigo),
	Constraint UsuarioRolFK Foreign Key (UsuarioRolCodigo) References Seguridad.Rol (RolCodigo),
	Constraint UsuarioNombreUQ Unique (UsuarioNombre),
	Constraint UsuarioContraseñaUQ Unique (UsuarioContraseña),
	Constraint UsuarioEstadoCK Check (UsuarioEstado='A' Or UsuarioEstado='I')
	)
	Go

	--========================================
	--	TABLA	CLIENTE
	--========================================
	--CLI0001
	--ClienteTipoDocumento = Dni, Pasaporte, 
	Create Table Seguridad.Cliente
	(
	ClienteCodigo nchar(7),
	ClienteNombre nvarchar(50) not null,
	ClienteApellidoPaterno nvarchar(50) not null,
	ClienteApellidoMaterno nvarchar(50) not null,
	NombreCompleto As ClienteNombre+' '+ClienteApellidoPaterno+' '+ClienteApellidoMaterno,
	ClienteNumeroTelefono nchar(9) not null,
	ClienteFechaNacimiento Date not null,
	ClienteDireccion nvarchar(100) not null,
	ClienteTipoDocumento nvarchar(20) not null,--Dni, Pasaporte, 
	ClienteNumeroDocumento nvarchar(12) not null,
	ClienteEstado char(1) Constraint ClienteEstadoDF Default 'A'
	Constraint ClientePK Primary Key (ClienteCodigo),	
	Constraint ClienteEstadoCK Check (ClienteEstado='A' Or ClienteEstado='I'),
	Constraint ClienteTipoDocumentoCK Check (ClienteTipoDocumento = 'Dni' Or ClienteTipoDocumento = 'Pasaporte')
	)
	Go

	--========================================
	--	TABLA	CUENTACREDITO
	--========================================
	--CCR0001
	Create Table Venta.CuentaCredito
	(
	CuentaCreditoCodigo nchar(7),
	CuentaCreditoFechaCreacion DateTime Constraint CuentaCreditoFechaCreacionDF Default GetDate(),
	CuentaCreditoLimite numeric(19,2) not null,
	CuentaCreditoSaldoDisponible numeric(19,2) not null,	
	CuentaCreditoClienteCodigo nchar(7) not null,
	CuentaCreditoEstado char(1) Constraint CuentaCreditoEstadoDF Default 'A'
	Constraint CuentaCreditoPK Primary key (CuentaCreditoCodigo),
	Constraint CuentaCreditoClienteFK Foreign Key (CuentaCreditoClienteCodigo) References Seguridad.Cliente (ClienteCodigo),
	Constraint CuentaCreditoSaldoDisponibleCK Check (CuentaCreditoSaldoDisponible <= CuentaCreditoLimite),
	Constraint CuentaCreditoLimiteCK Check (CuentaCreditoLimite >= CuentaCreditoSaldoDisponible),
	Constraint CuentaCreditoEstadoCK Check (CuentaCreditoEstado='A' Or CuentaCreditoEstado='I')	
	)
	Go

	--Creacion de una tabla para capturar los movimientos que se hacen en la tabla cuenta de credito

	--========================================
	--	TABLA	VENTA
	--========================================
	--VEN0001
	--VentaTipoPago== Contado o Credito
	--VentaEstadoPago== Pendiente, Pagado
	Create Table Venta.Venta
	(
	VentaCodigo nchar(7),
	VentaFecha DateTime Constraint VentaFechaDF Default GetDate(),
	VentaTotal numeric(19,2) not null,
	VentaTipoPago nvarchar(15) Constraint  VentaTipoPagoDF Default 'Contado',
	VentaEstadoPago nvarchar(15) Constraint VentaEstadoPagoDF Default 'Pagado',
	VentaClienteCodigo nchar(7) Constraint VentaClienteCodigoDF Default 'CLI0000',
	VentaUsuarioCodigo nchar(7) not null
	Constraint VentaPK Primary Key (VentaCodigo),
	Constraint VentaClienteFK Foreign Key (VentaClienteCodigo) References Seguridad.Cliente (ClienteCodigo),
	Constraint VentaUsuarioFK Foreign Key (VentaUsuarioCodigo) References Seguridad.Usuario (UsuarioCodigo),
	Constraint VentaFechaCK Check (VentaFecha<=GetDate()),
	Constraint VentaTipoPagoCK Check (VentaTipoPago='Contado' Or VentaTipoPago='Credito'),
	Constraint VentaEstadoPagoCK Check (VentaEstadoPago='Pendiente' Or VentaEstadoPago='Pagado')
	)
	Go

	--========================================
	--	TABLA	CATEGORIA
	--========================================
	--CAT0001
	Create Table Inventario.Categoria
	(
	CategoriaCodigo nchar(7),
	CategoriaTipo nvarchar(20) not null,
	CategoriaDescripcion nvarchar(100) not null,
	CategoriaEstado char(1) Constraint CategoriaEstadoDF Default 'A'
	Constraint CategoriaPK Primary key (CategoriaCodigo),
	Constraint CategoriaTipoUQ Unique (CategoriaTipo),
	Constraint CategoriaEstadoCK Check (CategoriaEstado='A' Or CategoriaEstado='I')
	)
	Go


	--========================================
	--	TABLA	PRODUCTO
	--========================================
	--PRO0001
	Create Table Inventario.Producto
	(
	ProductoCodigo nchar(7),
	ProductoNombre nvarchar(20) not null,
	ProductoPrecioUnitario numeric(19,2) not null,
	ProductoDescripcion nvarchar(100) not null,
	ProductoCategoriaCodigo nchar(7) not null,
	ProductoEstado char(1) Constraint ProductoEstadoDF Default 'A'
	Constraint ProductoPK Primary key (ProductoCodigo),
	Constraint ProductoCategoriaFK Foreign Key (ProductoCategoriaCodigo) References Inventario.Categoria (CategoriaCodigo),
	Constraint ProductoEstadoCK Check (ProductoEstado='A' Or ProductoEstado='I')
	)
	Go

	--========================================
	--	TABLA	STOCK
	--========================================
	--STO0001
	Create Table Inventario.Stock
	(
	StockCodigo nchar(7),
	StockCantidadActual numeric(19,2) not null,
	StockProductoCodigo nchar(7) not null,
	StockEstado char(1) Constraint StockEstadoDF Default 'A'
	Constraint StockPK Primary Key (StockCodigo),
	Constraint StockProductoFK Foreign key (StockProductoCodigo) References Inventario.Producto (ProductoCodigo),
	Constraint StockEstadoCK Check (StockEstado='A' Or StockEstado='I')
	)
	Go

	--========================================
	--	TABLA	DETALLEVENTA
	--========================================
	--DVE0001
	Create Table Venta.DetalleVenta
	(	
	DetalleVentaCantidad numeric(9,2) not null,
	DetalleVentaPrecioUnitario numeric(9,2) not null,
	DetalleVentaSubTotal numeric(9,2) not null,
	DetalleVentaVentaCodigo nchar(7) not null,
	DetalleVentaProductoCodigo nchar(7) not null,	
	Constraint DetalleVentaVentaFK Foreign Key (DetalleVentaVentaCodigo) References Venta.Venta (VentaCodigo),
	Constraint DetalleVentaProducto Foreign Key (DetalleVentaProductoCodigo) References Inventario.Producto (ProductoCodigo)
	)
	Go

	
	--========================================
	--	TABLA	CREDITO PAGO
	--========================================
	--CPA0001
	Create Table Venta.CreditoPago
	(
	CreditoPagoFechaPago DateTime Constraint CreditoPagoFechaPagoDF Default GetDate(),
	CreditoPagoMonto numeric(19,2) not null,
	CreditoPagoMetodoPago nvarchar(20) not null,--Yape o Efectivo
	CreditoPagoObservacion nvarchar(100) Constraint CreditoPagoObservacionDF Default 'Ninguna',
	CreditoPagoVentaCodigo nchar(7) not null	
	Constraint CreditoPagoVentaFK Foreign Key (CreditoPagoVentaCodigo) References Venta.Venta (VentaCodigo),	
	Constraint CreditoPagoMetodoPagoCK Check (CreditoPagoMetodoPago='Yape' or CreditoPagoMetodoPago='Efectivo')
	)
	Go

	--========================================
	--	TABLA	STOCK MOVIMIENTO
	--========================================
	--StockMovimientoTipo = 'E'entrada , 'S'salida
	--StockMovimientoMotivo == Venta , compra
	Create Table Inventario.StockMovimiento
	(
	StockMovimientoProductoCodigo nchar(7),
	StockMovimientoFecha DateTime Constraint StockMovimientoFechaDF Default GetDate(),
	StockMovimientoTipo char(1) not null,
	StockMovimientoCantidad numeric(19,2) not null,
	StockMovimientoMotivo nvarchar(20) not null
	Constraint StockMovimientoProductoFK Foreign Key (StockMovimientoProductoCodigo) References Inventario.Producto (ProductoCodigo),
	Constraint StockMovimientoTipoCK Check (StockMovimientoTipo='E' Or StockMovimientoTipo='S'),
	Constraint StockMovimientoMotivoCK Check (StockMovimientoMotivo='Venta' Or StockMovimientoMotivo='Compra')	
	)
	Go

	--========================================
	--	TABLA	PROVEEDOR
	--========================================
	--PRO001
	Create Table Seguridad.Proveedor
	(
	ProveedorCodigo nchar(7),
	ProveedorRazonSocial nvarchar(50) not null,
	ProveedorDireccion nvarchar(50) Constraint ProveedorDireccionDF Default 'No tiene',
	ProveedorTelefono nchar(9) not null,
	ProveedorEstado char(1) not null Constraint ProveedorEstadoDF Default 'A'
	Constraint ProveedorPK Primary Key (ProveedorCodigo),
	Constraint ProveedorRazonSocialUQ Unique (ProveedorRazonSocial),
	Constraint ProveedorEstadoCK Check (ProveedorEstado='A' or ProveedorEstado='I')
	)
	Go

	--========================================
	--	TABLA	COMPRA
	--========================================
	--algo clave: no deberías generar el movimiento de stock mientras la compra esté solo “registrada”. 
	--El stock debe actualizarse solo cuando la compra esté confirmada o validada.

	--CompraEstado == 'R' registrada, 'C' confirmada, 'A' anulada
	--COM0001
	Create Table Inventario.Compra 
	(
    CompraCodigo nchar(7),
    CompraFecha Date Constraint CompraFechaDF Default GetDate(),
    CompraTotal numeric(19,2) not null,
    CompraProveedorCodigo nchar(7) not null,
    CompraUsuarioCodigo nchar(7) not null,
    CompraEstado char(1) Constraint CompraEstadoDF Default 'R', 
    Constraint CompraPK Primary Key (CompraCodigo),
    Constraint CompraProveedorFK Foreign Key (CompraProveedorCodigo) References Seguridad.Proveedor (ProveedorCodigo),
    Constraint CompraUsuarioFK Foreign Key (CompraUsuarioCodigo) References Seguridad.Usuario (UsuarioCodigo),	
	Constraint CompraEstadoCK Check (CompraEstado='R' Or CompraEstado='C' Or CompraEstado='A')
	)
	Go

	--========================================
	--	TABLA	DETALLE COMPRA
	--========================================
	--DCO0001
	Create Table Inventario.DetalleCompra (
    DetalleCompraCodigo nchar(7),        
    DetalleCompraCantidad numeric(9,2) not null,
    DetalleCompraPrecioUnitario numeric(19,2) not null,
    DetalleCompraSubTotal As (DetalleCompraCantidad * DetalleCompraPrecioUnitario),
	DetalleCompraCompraCodigo nchar(7) not null,
	DetalleCompraProductoCodigo nchar(7) not null,
    Constraint DetalleCompraPK Primary Key (DetalleCompraCodigo),
    Constraint DetalleCompraCompraFK Foreign Key (DetalleCompraCompraCodigo) References Inventario.Compra(CompraCodigo),
    Constraint DetalleCompraProductoFK Foreign Key (DetalleCompraProductoCodigo) References Inventario.Producto(ProductoCodigo)
	)
	Go

	--=========================================================================================================================
	--=========================================================================================================================
	--=========================================================================================================================
	--											PROCEDIMIENTO ALMACENADOS
	--=========================================================================================================================
	--=========================================================================================================================
	--=========================================================================================================================	
	--========================================
	--	PROCEDURE	EMPLEADO
	--========================================

	-- Insertar un Empleado
	-- EMP0001
	Create Or Alter Procedure Seguridad.spEmpleadoInsertar
		(
		@EmpleadoCodigo nchar(7),
		@EmpleadoNombre nvarchar(50),
		@EmpleadoApellidoPaterno nvarchar(50),
		@EmpleadoApellidoMaterno nvarchar(50),
		@EmpleadoFechaNacimiento Date,
		@EmpleadoNumeroTelefono nchar(9),
		@EmpleadoCorreo nvarchar(50),
		@EmpleadoTipoDocumento nvarchar(20),
		@EmpleadoNumeroDocumento nvarchar(12)
		-- EmpleadoEstado tiene un valor DEFAULT 'A', no es necesario pasarlo
		)
		With Encryption
	As
		Begin
			Set NoCount On
			Set DateFormat dmy	
			-- Insertar un nuevo empleado en la tabla Seguridad.Empleado
			Insert Into Seguridad.Empleado (
				EmpleadoCodigo,
				EmpleadoNombre,
				EmpleadoApellidoPaterno,
				EmpleadoApellidoMaterno,
				EmpleadoFechaNacimiento,
				EmpleadoNumeroTelefono,
				EmpleadoCorreo,
				EmpleadoTipoDocumento,
				EmpleadoNumeroDocumento
			)
			Values (
				@EmpleadoCodigo,
				@EmpleadoNombre,
				@EmpleadoApellidoPaterno,
				@EmpleadoApellidoMaterno,
				@EmpleadoFechaNacimiento,
				@EmpleadoNumeroTelefono,
				@EmpleadoCorreo,
				@EmpleadoTipoDocumento,
				@EmpleadoNumeroDocumento
			)
			
		End
	Go

	-- Modificar un Empleado
	Create Or Alter Procedure Seguridad.spEmpleadoModificar
		(
		@EmpleadoCodigo nchar(7),
		@EmpleadoNombre nvarchar(50),
		@EmpleadoApellidoPaterno nvarchar(50),
		@EmpleadoApellidoMaterno nvarchar(50),
		@EmpleadoFechaNacimiento Date,
		@EmpleadoNumeroTelefono nchar(9),		
		@EmpleadoCorreo nvarchar(50),
		@EmpleadoTipoDocumento nvarchar(20), -- Se incluye para permitir su modificación si es necesario
		@EmpleadoNumeroDocumento nvarchar(12)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Actualizar los datos de un empleado existente
			Update Seguridad.Empleado
				Set EmpleadoNombre = @EmpleadoNombre,
					EmpleadoApellidoPaterno = @EmpleadoApellidoPaterno,
					EmpleadoApellidoMaterno = @EmpleadoApellidoMaterno,
					EmpleadoFechaNacimiento = @EmpleadoFechaNacimiento,
					EmpleadoNumeroTelefono = @EmpleadoNumeroTelefono,
					EmpleadoCorreo = @EmpleadoCorreo,
					EmpleadoTipoDocumento = @EmpleadoTipoDocumento,
					EmpleadoNumeroDocumento = @EmpleadoNumeroDocumento
				Where EmpleadoCodigo = @EmpleadoCodigo
				
		End
	Go

	-- Eliminar (desactivar) un Empleado
	Create Or Alter Procedure Seguridad.spEmpleadoEliminar
		(
		@EmpleadoCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Cambiar el estado de un empleado a 'I' (Inactivo)
			Update Seguridad.Empleado
				Set EmpleadoEstado = 'I'
				Where EmpleadoCodigo = @EmpleadoCodigo
				
		End
	Go

	-- Buscar un Empleado por su código
	Create Or Alter Procedure Seguridad.spEmpleadoBuscar
		(
		@EmpleadoCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Seleccionar todos los datos de un empleado específico
			Select
				EmpleadoCodigo,
				EmpleadoNombre,
				EmpleadoApellidoPaterno,
				EmpleadoApellidoMaterno,
				NombreCompleto, -- Columna calculada
				EmpleadoFechaNacimiento,
				Edad, -- Columna calculada
				EmpleadoNumeroTelefono,
				EmpleadoCorreo,
				EmpleadoTipoDocumento,
				EmpleadoNumeroDocumento,
				EmpleadoEstado
			From Seguridad.Empleado
			Where EmpleadoCodigo = @EmpleadoCodigo
		End
	Go

	-- Listar todos los Empleados Activos
	Create Or Alter Procedure Seguridad.spEmpleadoListarActivos
		With Encryption
	As
		Begin
			Set NoCount On
			-- Seleccionar todos los empleados de la tabla que están activos
			Select
				EmpleadoCodigo,
				EmpleadoNombre,
				EmpleadoApellidoPaterno,
				EmpleadoApellidoMaterno,
				NombreCompleto, -- Columna calculada
				EmpleadoFechaNacimiento,
				--Edad, -- Columna calculada
				EmpleadoNumeroTelefono,
				EmpleadoCorreo,
				EmpleadoTipoDocumento,
				EmpleadoNumeroDocumento
				--EmpleadoEstado
			From Seguridad.Empleado
			Where EmpleadoEstado = 'A'
		End
	Go

	-- Listar los Empleados Inactivos (Eliminados)
	Create Or Alter Procedure Seguridad.spEmpleadoListarInactivos
		With Encryption
	As
		Begin
			Set NoCount On
			-- Seleccionar todos los empleados de la tabla que están inactivos
			Select
				EmpleadoCodigo,
				EmpleadoNombre,
				EmpleadoApellidoPaterno,
				EmpleadoApellidoMaterno,
				--NombreCompleto, -- Columna calculada
				EmpleadoFechaNacimiento,
				--Edad, -- Columna calculada
				EmpleadoNumeroTelefono,
				EmpleadoCorreo,
				EmpleadoTipoDocumento,
				EmpleadoNumeroDocumento,
				EmpleadoEstado
			From Seguridad.Empleado
			Where EmpleadoEstado = 'I'
		End
	Go

	-- Recuperar (activar) un Empleado
	Create Or Alter Procedure Seguridad.spEmpleadoRecuperar
		(
		@EmpleadoCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Cambiar el estado de un empleado a 'A' (Activo)
			Update Seguridad.Empleado
				Set EmpleadoEstado = 'A'
				Where EmpleadoCodigo = @EmpleadoCodigo
		End
	Go

	--Obtener ultimo registro, para codigo automatico
	Create Or Alter Procedure Seguridad.spEmpleadoUltimo
		With Encryption
	As
		Begin
			Set NoCount On
				Select Top 1 EmpleadoCodigo From Seguridad.Empleado Order by EmpleadoCodigo Desc
		End
	Go


	--========================================
	--	PROCEDURE	ROL
	--========================================

	-- Insertar un Rol
	-- ROL0001
	Create Or Alter Procedure Seguridad.spRolInsertar
		(
		@RolCodigo nchar(7),
		@RolNombre nchar(50),
		@RolDescripcion nvarchar(100)
		-- RolEstado tiene un valor DEFAULT 'A', no es necesario pasarlo
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Insertar un nuevo rol en la tabla Seguridad.Rol
			Insert Into Seguridad.Rol (
				RolCodigo,
				RolNombre,
				RolDescripcion
			)
			Values (
				@RolCodigo,
				@RolNombre,
				@RolDescripcion
			)
		End
	Go

	-- Modificar un Rol
	Create Or Alter Procedure Seguridad.spRolModificar
		(
		@RolCodigo nchar(7),
		@RolNombre nchar(50),
		@RolDescripcion nvarchar(100)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Actualizar los datos de un rol existente
			Update Seguridad.Rol
				Set RolNombre = @RolNombre,
					RolDescripcion = @RolDescripcion
				Where RolCodigo = @RolCodigo
		End
	Go

	-- Eliminar (desactivar) un Rol
	Create Or Alter Procedure Seguridad.spRolEliminar
		(
		@RolCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Cambiar el estado de un rol a 'I' (Inactivo)
			Update Seguridad.Rol
				Set RolEstado = 'I'
				Where RolCodigo = @RolCodigo
		End
	Go

	-- Buscar un Rol por su código
	Create Or Alter Procedure Seguridad.spRolBuscar
		(
		@RolCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Seleccionar todos los datos de un rol específico
			Select
				RolCodigo,
				RolNombre,
				RolDescripcion,
				RolEstado
			From Seguridad.Rol
			Where RolCodigo = @RolCodigo
		End
	Go

	-- Listar todos los Roles Activos
	Create Or Alter Procedure Seguridad.spRolListarActivos
		With Encryption
	As
		Begin
			Set NoCount On
			-- Seleccionar todos los roles de la tabla que están activos
			Select
				RolCodigo,
				RolNombre,
				RolDescripcion,
				RolEstado
			From Seguridad.Rol
			Where RolEstado = 'A'
		End
	Go

	-- Listar los Roles Inactivos (Eliminados)
	Create Or Alter Procedure Seguridad.spRolListarInactivos
		With Encryption
	As
		Begin
			Set NoCount On
			-- Seleccionar todos los roles de la tabla que están inactivos
			Select
				RolCodigo,
				RolNombre,
				RolDescripcion,
				RolEstado
			From Seguridad.Rol
			Where RolEstado = 'I'
		End
	Go

	-- Recuperar (activar) un Rol
	Create Or Alter Procedure Seguridad.spRolRecuperar
		(
		@RolCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Cambiar el estado de un rol a 'A' (Activo)
			Update Seguridad.Rol
				Set RolEstado = 'A'
				Where RolCodigo = @RolCodigo
		End
	Go

	-- Obtener ultimo registro para codigo automatico
	Create Or Alter Procedure Seguridad.spRolUlltimo
		With Encryption
	As 
		Begin
			Set NoCount On
				Select Top 1 RolCodigo From Seguridad.Rol Order By RolCodigo desc
		End
	Go

	--========================================
	--	PROCEDURE	USUARIO
	--========================================

	-- Insertar un Usuario
	-- USU0001
	Create Or Alter Procedure Seguridad.spUsuarioInsertar
		(
		@UsuarioCodigo nchar(7),
		@UsuarioNombre nvarchar(50),
		@UsuarioContraseña nvarchar(50), 
		@UsuarioEmpleadoCodigo nchar(7),
		@UsuarioRolCodigo nchar(7)
		-- UsuarioEstado tiene un valor DEFAULT 'A', no es necesario pasarlo
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Insertar un nuevo usuario en la tabla Seguridad.Usuario
			Insert Into Seguridad.Usuario (
				UsuarioCodigo,
				UsuarioNombre,
				UsuarioContraseña,
				UsuarioEmpleadoCodigo,
				UsuarioRolCodigo
			)
			Values (
				@UsuarioCodigo,
				@UsuarioNombre,
				@UsuarioContraseña,
				@UsuarioEmpleadoCodigo,
				@UsuarioRolCodigo
			)
		End
	Go

	-- Modificar un Usuario
	Create Or Alter Procedure Seguridad.spUsuarioModificar
		(
		@UsuarioCodigo nchar(7),
		@UsuarioNombre nvarchar(50),
		@UsuarioContraseña nvarchar(50), 
		@UsuarioEmpleadoCodigo nchar(7),
		@UsuarioRolCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Actualizar los datos de un usuario existente
			Update Seguridad.Usuario
				Set UsuarioNombre = @UsuarioNombre,
					UsuarioContraseña = @UsuarioContraseña,
					UsuarioEmpleadoCodigo = @UsuarioEmpleadoCodigo,
					UsuarioRolCodigo = @UsuarioRolCodigo
				Where UsuarioCodigo = @UsuarioCodigo
		End
	Go

	-- Eliminar (desactivar) un Usuario
	Create Or Alter Procedure Seguridad.spUsuarioEliminar
		(
		@UsuarioCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Cambiar el estado de un usuario a 'I' (Inactivo)
			Update Seguridad.Usuario
				Set UsuarioEstado = 'I'
				Where UsuarioCodigo = @UsuarioCodigo
		End
	Go

	-- Buscar un Usuario por su código
	Create Or Alter Procedure Seguridad.spUsuarioBuscar
		(
		@UsuarioCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Seleccionar todos los datos de un usuario específico
			Select
				UsuarioCodigo,
				UsuarioNombre,
				UsuarioContraseña,
				UsuarioEmpleadoCodigo,
				UsuarioRolCodigo,
				UsuarioEstado
			From Seguridad.Usuario
			Where UsuarioCodigo = @UsuarioCodigo
		End
	Go

	-- Listar todos los Usuarios Activos
	Create Or Alter Procedure Seguridad.spUsuarioListarActivos
		With Encryption
	As
		Begin
			Set NoCount On
			-- Seleccionar todos los usuarios de la tabla que están activos
			Select
				UsuarioCodigo,
				UsuarioNombre,
				UsuarioContraseña,
				UsuarioEmpleadoCodigo,
				UsuarioRolCodigo,
				UsuarioEstado
			From Seguridad.Usuario
			Where UsuarioEstado = 'A'
		End
	Go

	-- Listar los Usuarios Inactivos (Eliminados)
	Create Or Alter Procedure Seguridad.spUsuarioListarInactivos
		With Encryption
	As
		Begin
			Set NoCount On
			-- Seleccionar todos los usuarios de la tabla que están inactivos
			Select
				UsuarioCodigo,
				UsuarioNombre,
				UsuarioContraseña,
				UsuarioEmpleadoCodigo,
				UsuarioRolCodigo,
				UsuarioEstado
			From Seguridad.Usuario
			Where UsuarioEstado = 'I'
		End
	Go

	-- Recuperar (activar) un Usuario
	Create Or Alter Procedure Seguridad.spUsuarioRecuperar
		(
		@UsuarioCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Cambiar el estado de un usuario a 'A' (Activo)
			Update Seguridad.Usuario
				Set UsuarioEstado = 'A'
				Where UsuarioCodigo = @UsuarioCodigo
		End
	Go

	--Validar Usuario
	Create Or Alter Procedure Seguridad.spUsuarioValidarLogin
		(
		@UsuarioNombre nvarchar(50),
		@UsuarioContraseña nvarchar(50)
		)
		With Encryption
	As
		Begin
			Set NoCount ON				
				--Validad si existe y esta activo
				If Exists (Select 1 From Seguridad.Usuario As U Where U.UsuarioNombre = @UsuarioNombre And U.UsuarioContraseña = @UsuarioContraseña And U.UsuarioEstado = 'A')
					Begin
						--Seleccionar el codigo ,nombre y rol del usuario ingresado
						Select U.UsuarioCodigo, U.UsuarioNombre, R.RolNombre From Seguridad.Usuario As U
						Join Seguridad.Rol As R On U.UsuarioRolCodigo = R.RolCodigo
						Where U.UsuarioNombre = @UsuarioNombre And U.UsuarioContraseña = @UsuarioContraseña
					End				
		End
	Go

	--Obtener ultimo codigo de usuario registrado
	Create Or Alter Procedure Seguridad.spUsuarioUltimoCodigo
		With Encryption
	As	
		Begin
			Set NoCount On
				Select Top 1 UsuarioCodigo From Seguridad.Usuario Order By UsuarioCodigo Desc
		End	
	Go
	
	--========================================
	--	PROCEDURE	CLIENTE
	--========================================

	-- Insertar un Cliente
	-- CLI0001
	Create Or Alter Procedure Seguridad.spClienteInsertar
		(
		@ClienteCodigo nchar(7),
		@ClienteNombre nvarchar(50),
		@ClienteApellidoPaterno nvarchar(50),
		@ClienteApellidoMaterno nvarchar(50),
		@ClienteNumeroTelefono nchar(9),
		@ClienteFechaNacimiento Date,
		@ClienteDireccion nvarchar(100),
		@ClienteTipoDocumento nvarchar(20),
		@ClienteNumeroDocumento nvarchar(12)
		-- ClienteEstado tiene un valor DEFAULT 'A', no es necesario pasarlo
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Insertar un nuevo cliente en la tabla Seguridad.Cliente
			Insert Into Seguridad.Cliente (
				ClienteCodigo,
				ClienteNombre,
				ClienteApellidoPaterno,
				ClienteApellidoMaterno,
				ClienteNumeroTelefono,
				ClienteFechaNacimiento,
				ClienteDireccion,
				ClienteTipoDocumento,
				ClienteNumeroDocumento
			)
			Values (
				@ClienteCodigo,
				@ClienteNombre,
				@ClienteApellidoPaterno,
				@ClienteApellidoMaterno,
				@ClienteNumeroTelefono,
				@ClienteFechaNacimiento,
				@ClienteDireccion,
				@ClienteTipoDocumento,
				@ClienteNumeroDocumento
			)
		End
	Go

	-- Modificar un Cliente
	Create Or Alter Procedure Seguridad.spClienteModificar
		(
		@ClienteCodigo nchar(7),
		@ClienteNombre nvarchar(50),
		@ClienteApellidoPaterno nvarchar(50),
		@ClienteApellidoMaterno nvarchar(50),
		@ClienteNumeroTelefono nchar(9),
		@ClienteFechaNacimiento Date,
		@ClienteDireccion nvarchar(100),
		@ClienteTipoDocumento nvarchar(20),
		@ClienteNumeroDocumento nvarchar(12)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Actualizar los datos de un cliente existente
			Update Seguridad.Cliente
				Set ClienteNombre = @ClienteNombre,
					ClienteApellidoPaterno = @ClienteApellidoPaterno,
					ClienteApellidoMaterno = @ClienteApellidoMaterno,
					ClienteNumeroTelefono = @ClienteNumeroTelefono,
					ClienteFechaNacimiento = @ClienteFechaNacimiento,
					ClienteDireccion = @ClienteDireccion,
					ClienteTipoDocumento = @ClienteTipoDocumento,
					ClienteNumeroDocumento = @ClienteNumeroDocumento
				Where ClienteCodigo = @ClienteCodigo
		End
	Go

	-- Eliminar (desactivar) un Cliente
	Create Or Alter Procedure Seguridad.spClienteEliminar
		(
		@ClienteCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
				If Not Exists (Select 1 From Venta.CuentaCredito Where CuentaCreditoClienteCodigo = @ClienteCodigo And CuentaCreditoEstado = 'A')
					Begin--Si no tiene una Cuenta de credito creada
						-- Cambiar el estado de un cliente a 'I' (Inactivo)
						Update Seguridad.Cliente
							Set ClienteEstado = 'I'
							Where ClienteCodigo = @ClienteCodigo
							Return 1--si no tiene una cuenta de credito y no esta activa
					End
				Else
					Begin
						Return 0--Si tiene una cuenta de credito y esta activa 
					End
		End
	Go

	-- Buscar un Cliente por su código
	Create Or Alter Procedure Seguridad.spClienteBuscar
		(
		@ClienteCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Seleccionar todos los datos de un cliente específico
			Select
				ClienteCodigo,
				ClienteNombre,
				ClienteApellidoPaterno,
				ClienteApellidoMaterno,
				NombreCompleto, -- Columna calculada
				ClienteNumeroTelefono,
				ClienteFechaNacimiento,
				ClienteDireccion,
				ClienteTipoDocumento,
				ClienteNumeroDocumento,
				ClienteEstado
			From Seguridad.Cliente
			Where ClienteCodigo = @ClienteCodigo
		End
	Go

	-- Listar todos los Clientes Activos
	Create Or Alter Procedure Seguridad.spClienteListarActivos
		With Encryption
	As
		Begin
			Set NoCount On
			-- Seleccionar todos los clientes de la tabla que están activos
			Select
				ClienteCodigo,
				ClienteNombre,
				ClienteApellidoPaterno,
				ClienteApellidoMaterno,
				NombreCompleto, -- Columna calculada
				ClienteNumeroTelefono,
				ClienteFechaNacimiento,
				ClienteDireccion,
				ClienteTipoDocumento,
				ClienteNumeroDocumento,
				ClienteEstado
			From Seguridad.Cliente
			Where ClienteEstado = 'A'
		End
	Go

	-- Listar los Clientes Inactivos (Eliminados)
	Create Or Alter Procedure Seguridad.spClienteListarInactivos
		With Encryption
	As
		Begin
			Set NoCount On
			-- Seleccionar todos los clientes de la tabla que están inactivos
			Select
				ClienteCodigo,
				ClienteNombre,
				ClienteApellidoPaterno,
				ClienteApellidoMaterno,
				NombreCompleto, -- Columna calculada
				ClienteNumeroTelefono,
				ClienteFechaNacimiento,
				ClienteDireccion,
				ClienteTipoDocumento,
				ClienteNumeroDocumento,
				ClienteEstado
			From Seguridad.Cliente
			Where ClienteEstado = 'I'
		End
	Go

	-- Recuperar (activar) un Cliente
	Create Or Alter Procedure Seguridad.spClienteRecuperar
		(
		@ClienteCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Cambiar el estado de un cliente a 'A' (Activo)
			Update Seguridad.Cliente
				Set ClienteEstado = 'A'
				Where ClienteCodigo = @ClienteCodigo
		End
	Go

	--Obtener  el ultimo codigo de cliente
	Create Or Alter Procedure Seguridad.spClienteUltimoCodigo
		With Encryption
	As	
		Begin
			Set NoCount On
				Select Top 1 ClienteCodigo From Seguridad.Cliente Order by ClienteCodigo Desc
	    End
	Go

	
	--========================================
	--	PROCEDURE	CUENTACREDITO
	--========================================
	--Verificar que el Cliente tenga un estado A
	Create Or Alter Procedure Venta.spValidarCliente
		(
		@CuentaCreditoClienteCodigo nchar(7) 
		)
		With Encryption
	As	
		Begin 
			Set NoCount On
			If Exists (Select 1 From Seguridad.Cliente Where ClienteCodigo = @CuentaCreditoClienteCodigo And ClienteEstado = 'A')
				Begin
					Return 1
				End
			Else
				Begin
					Return 0
				End
		End
	Go

	-- Insertar una Cuenta de Crédito
	-- CCR0001
	Create Or Alter Procedure Venta.spCuentaCreditoInsertar
		(
		@CuentaCreditoCodigo nchar(7),
		--@CuentaCreditoFechaCreacion Date, = no se puede modificar ni insertar la fecha de creación
		@CuentaCreditoLimite numeric(19,2) ,
		--@CuentaCreditoSaldoDisponible numeric(19,2),--no debe ingresarse en la interfaz(debe estar bloqueado)
		@CuentaCreditoClienteCodigo nchar(7) 		
		--@CuentaCreditoEstado = no se ingresa
		)
		With Encryption
	As
		Begin
			Set NoCount On
				Declare @ClienteCodigo Int
				Exec @ClienteCodigo = Venta.spValidarCliente @CuentaCreditoClienteCodigo
					If (@ClienteCodigo = 1)
						Begin
							Insert Into Venta.CuentaCredito 
								(
								CuentaCreditoCodigo, 							
								CuentaCreditoLimite, 
								CuentaCreditoSaldoDisponible, 
								CuentaCreditoClienteCodigo						
								)
							Values
								(
								@CuentaCreditoCodigo,						
								@CuentaCreditoLimite,
								@CuentaCreditoLimite,	
								@CuentaCreditoClienteCodigo
								)
							Return 1--Registro exitoso
						End
					Else
						Begin 
							Return 0--Si el Cliente no esta Activo
						End
		End
	Go

	-- Modificar una Cuenta de Crédito
	Create Or Alter Procedure Venta.spCuentaCreditoModificar
		(
		@CuentaCreditoCodigo nchar(7),--no se puede cambiar en la interfaz, debe bloqueado
		@CuentaCreditoLimite numeric(19,2),
		@CuentaCreditoSaldoDisponible numeric(19,2),--no se puede cambiar en la interfaz, debe estar bloqueado
		@CuentaCreditoClienteCodigo nchar(7)--en la interfaz no me debe permitir cambiar al cliente, deber estar bloqueado
		)
		With Encryption
	As
		Begin	
			Set NoCount On
				Declare @SaldoDisponible numeric(19,2)
				Declare @Limite numeric(19,2)
					Select 
					@SaldoDisponible = CC.CuentaCreditoSaldoDisponible, 
					@Limite = CC.CuentaCreditoLimite
					From Venta.CuentaCredito As CC Where CuentaCreditoCodigo = @CuentaCreditoCodigo
						If(@CuentaCreditoLimite >= @Limite)
							Begin
								Declare @Cliente Int
								Exec @Cliente = Venta.spValidarCliente @CuentaCreditoClienteCodigo
									If (@Cliente = 1)
										Begin
											Update Venta.CuentaCredito 
											Set 
											CuentaCreditoLimite = @CuentaCreditoLimite,
											CuentaCreditoSaldoDisponible = @SaldoDisponible + (@CuentaCreditoLimite - @Limite),
											CuentaCreditoClienteCodigo = @CuentaCreditoClienteCodigo
											Where CuentaCreditoCodigo = @CuentaCreditoCodigo
											Return 1--Modificación Exitosa
										End
									Else
										Begin
											Return 0--Si el cliente no esta Activo
										End							
							End
						Else
							Begin
								Return -1 --si el limite es inferior al antiguo limite
							End								
		End
	Go



	-- Eliminar (desactivar) una Cuenta de Crédito
	-- Solo si el cliente esta activo
	-- no tenga deudas
	Create Or Alter Procedure Venta.spCuentaCreditoEliminar
		(
		@CuentaCreditoCodigo nchar(7),
		@CuentaCreditoClienteCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
				Declare @Cliente Int
				Exec @Cliente = Venta.spValidarCliente @CuentaCreditoClienteCodigo
					If (@Cliente = 1)--Si el cliente esta activo
						Begin
							Declare @Limite numeric(19,2)
							Declare @SaldoDisponible numeric(19,2)
								Select 
								@Limite = CuentaCreditoLimite,
								@SaldoDisponible = CuentaCreditoSaldoDisponible
								From Venta.CuentaCredito Where CuentaCreditoCodigo = @CuentaCreditoCodigo
									If(@Limite = @SaldoDisponible)
										Begin
											Update Venta.CuentaCredito Set CuentaCreditoEstado= 'I' Where CuentaCreditoCodigo = @CuentaCreditoCodigo
											Return 1 -- Eliminacion exitosa
										End
									Else
										Begin
											Return -1 --Cliente con deuda
										End
						End
					Else
						Begin
							Return 0--Si el cliente no esta activo
						End			
		End
	Go

	-- Buscar una Cuenta de Crédito por su código
	Create Or Alter Procedure Venta.spCuentaCreditoBuscar
		(
		@CuentaCreditoCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Seleccionar todos los datos de una cuenta de crédito específica
			Select
				CuentaCreditoCodigo,
				CuentaCreditoFechaCreacion,
				CuentaCreditoLimite,
				CuentaCreditoSaldoDisponible,
				CuentaCreditoClienteCodigo,
				CuentaCreditoEstado
			From Venta.CuentaCredito
			Where CuentaCreditoCodigo = @CuentaCreditoCodigo
		End
	Go

	-- Listar todas las Cuentas de Crédito Activas
	Create Or Alter Procedure Venta.spCuentaCreditoListar
		With Encryption
	As
		Begin
			Set NoCount On
			-- Seleccionar todas las cuentas de crédito de la tabla que están activas
			Select
				CuentaCreditoCodigo,
				CuentaCreditoFechaCreacion,
				CuentaCreditoLimite,
				CuentaCreditoSaldoDisponible,
				CuentaCreditoClienteCodigo				
			From Venta.CuentaCredito
			Where CuentaCreditoEstado = 'A'
		End
	Go

	-- Listar las Cuentas de Crédito Inactivas (Eliminadas)
	Create Or Alter Procedure Venta.spCuentaCreditoListarEliminados
		With Encryption
	As
		Begin
			Set NoCount On
			-- Seleccionar todas las cuentas de crédito de la tabla que están inactivas
			Select
				CuentaCreditoCodigo,
				CuentaCreditoFechaCreacion,
				CuentaCreditoLimite,
				CuentaCreditoSaldoDisponible,
				CuentaCreditoClienteCodigo				
			From Venta.CuentaCredito
			Where CuentaCreditoEstado = 'I'
		End
	Go

	-- Recuperar (activar) una Cuenta de Crédito
	Create Or Alter Procedure Venta.spCuentaCreditoRecuperar
		(
		@CuentaCreditoCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Cambiar el estado de una cuenta de crédito a 'A' (Activo)
			Update Venta.CuentaCredito
				Set CuentaCreditoEstado = 'A'
				Where CuentaCreditoCodigo = @CuentaCreditoCodigo
		End
	Go

	--Obtener el ultimo codigo
	Create Or Alter Procedure Venta.spCuentaCreditoUltimoCodigo
		With Encryption
	As	
		Begin
			Set NoCount On
				Select Top 1 CuentaCreditoCodigo From Venta.CuentaCredito Order By CuentaCreditoCodigo Desc
		End
	Go

	--Procedure para mostrar todas las cuentas de credito por pagar osea un saldo inferior al limite
	Create Or Alter Procedure Venta.spCuentaCreditoPorCobrar
		With Encryption
	As	
		Begin
			Set NoCount On
				Select 
				CC.CuentaCreditoCodigo,
				CC.CuentaCreditoFechaCreacion,
				CC.CuentaCreditoLimite,
				CC.CuentaCreditoSaldoDisponible,
				C.ClienteCodigo,
				C.NombreCompleto,
				C.ClienteTipoDocumento,
				C.ClienteNumeroDocumento
				From Venta.CuentaCredito As CC
				Join Seguridad.Cliente As C On CC.CuentaCreditoClienteCodigo = C.ClienteCodigo
				Where CC.CuentaCreditoSaldoDisponible < CC.CuentaCreditoLimite And CC.CuentaCreditoEstado = 'A'
		End
	Go


	--========================================
	--	PROCEDURE CREDITO PAGO
	--========================================
	--Para consultar la venta para pagar, mostrar solo las ventas a credito con estado de pago pendientes
	Create Or Alter Procedure Venta.spConsultarVenta
		With Encryption 
	As 
		Begin
			Set NoCount On
				Select 
				V.VentaCodigo, 
				V.VentaFecha, 
				C.ClienteCodigo, 
				C.NombreCompleto, 
				CC.CuentaCreditoCodigo, 
				CC.CuentaCreditoSaldoDisponible 
				From Venta.Venta As V 
				Join Seguridad.Cliente As C On V.VentaClienteCodigo = C.ClienteCodigo
				Join Venta.CuentaCredito As CC On C.ClienteCodigo = CC.CuentaCreditoClienteCodigo
				Where VentaTipoPago = 'Credito' And VentaEstadoPago = 'Pendiente'
		End
	Go

	--Para Filtrar o Buscar en la tabla donde se muestran las Ventas  a Credito pendientes
	Create Or Alter Procedure Venta.spFiltrarVentaPorCliente
		(
		@ClienteNumeroDocumento nvarchar(12)
		)
		With Encryption
	As 
		Begin
			Set NoCount ON
				Select 
				V.VentaCodigo, 
				V.VentaFecha, 
				C.ClienteCodigo, 
				C.NombreCompleto, 
				CC.CuentaCreditoCodigo, 
				CC.CuentaCreditoSaldoDisponible 
				From Venta.Venta As V 
				Join Seguridad.Cliente As C On V.VentaClienteCodigo = C.ClienteCodigo
				Join Venta.CuentaCredito As CC On C.ClienteCodigo = CC.CuentaCreditoClienteCodigo
				Where VentaTipoPago = 'Credito' And VentaEstadoPago = 'Pendiente' And C.ClienteNumeroDocumento = @ClienteNumeroDocumento
		End
	Go

	--Registrar Pago  Credito
	--CPA0001
	CREATE OR ALTER PROCEDURE Venta.spCreditoPagoInsertar
		(
			@CreditoPagoMonto           NUMERIC(19,2),
			@CreditoPagoMetodoPago      NVARCHAR(20),   -- Yape o Efectivo
			@CreditoPagoObservacion     NVARCHAR(100),
			@CreditoPagoVentaCodigo     NCHAR(7)			
		)
		WITH ENCRYPTION
	AS
		BEGIN
			Set NoCount On		
					-- Declaración de variables
					DECLARE @CuentaCredito     NCHAR(7)
					DECLARE @SaldoDisponible   NUMERIC(19,2)
					DECLARE @Limite            NUMERIC(19,2)

					-- Obtención de datos
					SELECT 
						@CuentaCredito    = CC.CuentaCreditoCodigo,
						@SaldoDisponible  = CC.CuentaCreditoSaldoDisponible,
						@Limite           = CC.CuentaCreditoLimite
					FROM Venta.Venta AS V
					JOIN Seguridad.Cliente AS C ON V.VentaClienteCodigo = C.ClienteCodigo
					JOIN Venta.CuentaCredito AS CC ON C.ClienteCodigo = CC.CuentaCreditoClienteCodigo
					WHERE V.VentaCodigo = @CreditoPagoVentaCodigo
			
					-- Actualizar saldo disponible
					UPDATE Venta.CuentaCredito
					SET CuentaCreditoSaldoDisponible = @SaldoDisponible + @CreditoPagoMonto
					WHERE CuentaCreditoCodigo = @CuentaCredito

					-- Marcar venta como pagada
					UPDATE Venta.Venta
					SET VentaEstadoPago = 'Pagado'
					WHERE VentaCodigo = @CreditoPagoVentaCodigo

					-- Registrar el pago
					INSERT INTO Venta.CreditoPago
					(
						CreditoPagoMonto,
						CreditoPagoMetodoPago,
						CreditoPagoObservacion,
						CreditoPagoVentaCodigo
					)
					VALUES
					(
						@CreditoPagoMonto,
						@CreditoPagoMetodoPago,
						@CreditoPagoObservacion,
						@CreditoPagoVentaCodigo
					)										
		END
	GO




	--========================================
	--	PROCEDURE	PROVEEDOR
	--========================================
	
		-- Insertar un Proveedor
	-- PRO0001
	Create Or Alter Procedure Seguridad.spProveedorInsertar
	(
		@ProveedorCodigo nchar(7),
		@ProveedorRazonSocial nvarchar(50),
		@ProveedorDireccion nvarchar(50),
		@ProveedorTelefono nchar(9)
		-- ProveedorEstado tiene un valor DEFAULT 'A', no es necesario pasarlo
	)
	With Encryption
	As
	Begin
		Set NoCount On;

		Insert Into Seguridad.Proveedor (
			ProveedorCodigo,
			ProveedorRazonSocial,
			ProveedorDireccion,
			ProveedorTelefono			
		)
		Values (
			@ProveedorCodigo,
			@ProveedorRazonSocial,
			@ProveedorDireccion,
			@ProveedorTelefono			
		)
	End
	Go

	-- Modificar un Proveedor
	Create Or Alter Procedure Seguridad.spProveedorModificar
	(
		@ProveedorCodigo nchar(7),
		@ProveedorRazonSocial nvarchar(50),
		@ProveedorDireccion nvarchar(50),
		@ProveedorTelefono nchar(9)
	)
	With Encryption
	As
	Begin
		Set NoCount On;

		Update Seguridad.Proveedor
		Set
			ProveedorRazonSocial = @ProveedorRazonSocial,
			ProveedorDireccion = @ProveedorDireccion,
			ProveedorTelefono = @ProveedorTelefono
		Where ProveedorCodigo = @ProveedorCodigo
	End
	Go

	-- Eliminar (desactivar) un Proveedor
	Create Or Alter Procedure Seguridad.spProveedorEliminar
	(
		@ProveedorCodigo nchar(7)
	)
	With Encryption
	As
	Begin
		Set NoCount On;

		Update Seguridad.Proveedor
		Set ProveedorEstado = 'I'
		Where ProveedorCodigo = @ProveedorCodigo
	End
	Go

	-- Recuperar (activar) un Proveedor
	Create Or Alter Procedure Seguridad.spProveedorRecuperar
	(
		@ProveedorCodigo nchar(7)
	)
	With Encryption
	As
	Begin
		Set NoCount On;

		Update Seguridad.Proveedor
		Set ProveedorEstado = 'A'
		Where ProveedorCodigo = @ProveedorCodigo
	End
	Go

	-- Buscar un Proveedor por su código
	Create Or Alter Procedure Seguridad.spProveedorBuscar
	(
		@ProveedorCodigo nchar(7)
	)
	With Encryption
	As
	Begin
		Set NoCount On;

		Select
			ProveedorCodigo,
			ProveedorRazonSocial,
			ProveedorDireccion,
			ProveedorTelefono			
		From Seguridad.Proveedor
		Where ProveedorCodigo = @ProveedorCodigo
	End
	Go

	-- Listar Proveedores Activos
	Create Or Alter Procedure Seguridad.spProveedorListar
	With Encryption
	As
	Begin
		Set NoCount On;

		Select
			ProveedorCodigo,
			ProveedorRazonSocial,
			ProveedorDireccion,
			ProveedorTelefono			
		From Seguridad.Proveedor
		Where ProveedorEstado = 'A'
	End
	Go

	-- Listar Proveedores Inactivos (Eliminados)
	Create Or Alter Procedure Seguridad.spProveedorListarEliminados
	With Encryption
	As
	Begin
		Set NoCount On;

		Select
			ProveedorCodigo,
			ProveedorRazonSocial,
			ProveedorDireccion,
			ProveedorTelefono			
		From Seguridad.Proveedor
		Where ProveedorEstado = 'I'
	End
	Go

	-- Obtener último código de proveedor
	Create Or Alter Procedure Seguridad.spProveedorUltimoCodigo
	With Encryption
	As
	Begin
		Set NoCount On;

		Select Top 1 ProveedorCodigo
		From Seguridad.Proveedor
		Order By ProveedorCodigo Desc
	End
	Go



	--========================================
	--	PROCEDURE	CATEGORIA
	--========================================

	-- Insertar una Categoría
	-- CAT0001
	Create Or Alter Procedure Inventario.spCategoriaInsertar
		(
		@CategoriaCodigo nchar(7),
		@CategoriaTipo nvarchar(20),
		@CategoriaDescripcion nvarchar(100)
		-- CategoriaEstado tiene un valor DEFAULT 'A', no es necesario pasarlo
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Insertar una nueva categoría en la tabla Inventario.Categoria
			Insert Into Inventario.Categoria (
				CategoriaCodigo,
				CategoriaTipo,
				CategoriaDescripcion
			)
			Values (
				@CategoriaCodigo,
				@CategoriaTipo,
				@CategoriaDescripcion
			)
		End
	Go

	-- Modificar una Categoría
	Create Or Alter Procedure Inventario.spCategoriaModificar
		(
		@CategoriaCodigo nchar(7),
		@CategoriaTipo nvarchar(20),
		@CategoriaDescripcion nvarchar(100)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Actualizar los datos de una categoría existente
			Update Inventario.Categoria
				Set CategoriaTipo = @CategoriaTipo,
					CategoriaDescripcion = @CategoriaDescripcion
				Where CategoriaCodigo = @CategoriaCodigo
		End
	Go

	-- Eliminar (desactivar) una Categoría
	Create Or Alter Procedure Inventario.spCategoriaEliminar
		(
		@CategoriaCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Cambiar el estado de una categoría a 'I' (Inactivo)
			Update Inventario.Categoria
				Set CategoriaEstado = 'I'
				Where CategoriaCodigo = @CategoriaCodigo
		End
	Go

	-- Buscar una Categoría por su código
	Create Or Alter Procedure Inventario.spCategoriaBuscar
		(
		@CategoriaCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Seleccionar todos los datos de una categoría específica
			Select
				CategoriaCodigo,
				CategoriaTipo,
				CategoriaDescripcion,
				CategoriaEstado
			From Inventario.Categoria
			Where CategoriaCodigo = @CategoriaCodigo
		End
	Go

	-- Listar todas las Categorías Activas
	Create Or Alter Procedure Inventario.spCategoriaListar
		With Encryption
	As
		Begin
			Set NoCount On
			-- Seleccionar todas las categorías de la tabla que están activas
			Select
				CategoriaCodigo,
				CategoriaTipo,
				CategoriaDescripcion,
				CategoriaEstado
			From Inventario.Categoria
			Where CategoriaEstado = 'A'
		End
	Go

	-- Listar las Categorías Inactivas (Eliminadas)
	Create Or Alter Procedure Inventario.spCategoriaListarEliminado
		With Encryption
	As
		Begin
			Set NoCount On
			-- Seleccionar todas las categorías de la tabla que están inactivos
			Select
				CategoriaCodigo,
				CategoriaTipo,
				CategoriaDescripcion,
				CategoriaEstado
			From Inventario.Categoria
			Where CategoriaEstado = 'I'
		End
	Go

	-- Recuperar (activar) una Categoría
	Create Or Alter Procedure Inventario.spCategoriaRecuperar
		(
		@CategoriaCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Cambiar el estado de una categoría a 'A' (Activo)
			Update Inventario.Categoria
				Set CategoriaEstado = 'A'
				Where CategoriaCodigo = @CategoriaCodigo
		End
	Go

	-- Obtener el ultimo codigo de registro para el codigo automatico
	Create Or Alter Procedure Inventario.spCategoriaUltimoCodigo
		With Encryption
	As 
		Begin
			Set NoCount On
			 Select Top 1 CategoriaCodigo From Inventario.Categoria Order By CategoriaCodigo Desc
		End
	Go
	--========================================
	--	PROCEDURE	PRODUCTO
	--========================================

	-- Insertar un Producto
	-- PRO0001
	Create Or Alter Procedure Inventario.spProductoInsertar
		(
		@ProductoCodigo nchar(7),
		@ProductoNombre nvarchar(20),
		@ProductoPrecioUnitario numeric(19,2),
		@ProductoDescripcion nvarchar(100),
		@ProductoCategoriaCodigo nchar(7)
		-- ProductoEstado tiene un valor DEFAULT 'A', no es necesario pasarlo
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Insertar un nuevo producto en la tabla Inventario.Producto
			Insert Into Inventario.Producto (
				ProductoCodigo,
				ProductoNombre,
				ProductoPrecioUnitario,
				ProductoDescripcion,
				ProductoCategoriaCodigo
			)
			Values (
				@ProductoCodigo,
				@ProductoNombre,
				@ProductoPrecioUnitario,
				@ProductoDescripcion,
				@ProductoCategoriaCodigo
			)
		End
	Go

	-- Modificar un Producto
	Create Or Alter Procedure Inventario.spProductoModificar
		(
		@ProductoCodigo nchar(7),
		@ProductoNombre nvarchar(20),
		@ProductoPrecioUnitario numeric(19,2),
		@ProductoDescripcion nvarchar(100),
		@ProductoCategoriaCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Actualizar los datos de un producto existente
			Update Inventario.Producto
				Set ProductoNombre = @ProductoNombre,
					ProductoPrecioUnitario = @ProductoPrecioUnitario,
					ProductoDescripcion = @ProductoDescripcion,
					ProductoCategoriaCodigo = @ProductoCategoriaCodigo
				Where ProductoCodigo = @ProductoCodigo
		End
	Go

	-- Eliminar (desactivar) un Producto
	Create Or Alter Procedure Inventario.spProductoEliminar
	(
    @ProductoCodigo nchar(7)
	)
	With Encryption
	As
	Begin
		Set NoCount On;

		-- Verificar si el producto tiene stock igual a cero
		If  not Exists (
			Select 1
			From Inventario.Stock As S
			Where S.StockProductoCodigo = @ProductoCodigo
			  And S.StockCantidadActual > 0
		)
		Begin
			-- Si el stock es 0, proceder a desactivar el producto
			Update Inventario.Producto
			Set ProductoEstado = 'I'
			Where ProductoCodigo = @ProductoCodigo;

			Return 1; -- Eliminación exitosa
		End
		Else
		Begin
			Return 0; -- No se puede eliminar, stock diferente de 0
		End
	End
Go

	-- Buscar un Producto por su código
	Create Or Alter Procedure Inventario.spProductoBuscar
		(
		@ProductoCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Seleccionar todos los datos de un producto específico
			Select
				ProductoCodigo,
				ProductoNombre,
				ProductoPrecioUnitario,
				ProductoDescripcion,
				ProductoCategoriaCodigo,
				ProductoEstado
			From Inventario.Producto
			Where ProductoCodigo = @ProductoCodigo
		End
	Go
	-- Buscar un Producto por su código pero tan bien con su stock
	Create Or Alter Procedure Inventario.spProductoBuscarConStock
		(
		@ProductoCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
				Select
				P.ProductoCodigo,
				P.ProductoNombre,
				S.StockCantidadActual,
				P.ProductoPrecioUnitario
				From Inventario.Producto As P
				Join Inventario.Stock As S On P.ProductoCodigo = S.StockProductoCodigo
				Where P.ProductoCodigo = @ProductoCodigo and P.ProductoEstado = 'A'
		End
	Go
	

	-- Listar todos los Productos Activos
	Create Or Alter Procedure Inventario.spProductoListar
		With Encryption
	As
		Begin
			Set NoCount On
			-- Seleccionar todos los productos de la tabla que están activos
			Select
				ProductoCodigo,
				ProductoNombre,
				ProductoPrecioUnitario,
				ProductoDescripcion,
				ProductoCategoriaCodigo,
				ProductoEstado
			From Inventario.Producto
			Where ProductoEstado = 'A'
		End
	Go

	-- Listar los Productos Inactivos (Eliminados)
	Create Or Alter Procedure Inventario.spProductoListarEliminado
		With Encryption
	As
		Begin
			Set NoCount On
			-- Seleccionar todos los productos de la tabla que están inactivos
			Select
				ProductoCodigo,
				ProductoNombre,
				ProductoPrecioUnitario,
				ProductoDescripcion,
				ProductoCategoriaCodigo,
				ProductoEstado
			From Inventario.Producto
			Where ProductoEstado = 'I'
		End
	Go

	-- Recuperar (activar) un Producto
	Create Or Alter Procedure Inventario.spProductoRecuperar
		(
		@ProductoCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Cambiar el estado de un producto a 'A' (Activo)
			Update Inventario.Producto
				Set ProductoEstado = 'A'
				Where ProductoCodigo = @ProductoCodigo
		End
	Go

	-- OBtener el ultimo codigo de los productos
	Create Or Alter Procedure Inventario.spProductoUltimoCodigo
		With Encryption
	As
		Begin
			Set NoCount On
				Select Top 1 ProductoCodigo From Inventario.Producto Order By ProductoCodigo Desc
		End
	go
	--========================================
	--	PROCEDURE	STOCK
	--========================================

	-- Insertar un registro de Stock
	-- STO0001
	-- Nota: La inserción de stock suele ocurrir cuando un nuevo producto se introduce o se inicializa su inventario.
	Create Or Alter Procedure Inventario.spStockInsertar
		(
		@StockCodigo nchar(7),
		@StockCantidadActual numeric(19,2),
		@StockProductoCodigo nchar(7)
		-- StockEstado tiene un valor DEFAULT 'A', no es necesario pasarlo
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Inserta un nuevo registro de stock en la tabla Inventario.Stock
			Insert Into Inventario.Stock (
				StockCodigo,
				StockCantidadActual,
				StockProductoCodigo
			)
			Values (
				@StockCodigo,
				@StockCantidadActual,
				@StockProductoCodigo
			)
		End
	Go	

	-- Eliminar (desactivar) un registro de Stock
	-- Nota: Ahora se realiza una eliminación lógica cambiando el estado a 'I'.
	Create Or Alter Procedure Inventario.spStockEliminar
		(
		@StockCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
				Declare @Cantidad numeric(19,2)
				Select @Cantidad = StockCantidadActual From Inventario.Stock Where StockCodigo = @StockCodigo
					If(@Cantidad = 0)--Que el Stock no este lleno
						Begin
							-- Cambia el estado de un registro de stock a 'I' (Inactivo)
							Update Inventario.Stock
								Set StockEstado = 'I'
								Where StockCodigo = @StockCodigo
								Return 1 --Stock eliminado
						End
					Else
						Begin
							Return 0 -- Stock lleno
						End			
		End
	Go

	-- Buscar un Stock por su código
	Create Or Alter Procedure Inventario.spStockBuscar
		(
		@StockCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Selecciona todos los datos de un registro de stock específico
			Select
				StockCodigo,
				StockCantidadActual,
				StockProductoCodigo,
				StockEstado
			From Inventario.Stock
			Where StockCodigo = @StockCodigo
		End
	Go

	-- Listar todos los registros de Stock Activos
	Create Or Alter Procedure Inventario.spStockListarActivos
		With Encryption
	As
		Begin
			Set NoCount On
			-- Selecciona todos los registros de stock de la tabla que están activos
			Select
				StockCodigo,
				StockCantidadActual,
				StockProductoCodigo,
				StockEstado
			From Inventario.Stock
			Where StockEstado = 'A'
		End
	Go

	-- Listar todos los registros de Stock Inactivos (Eliminados Lógicamente)
	Create Or Alter Procedure Inventario.spStockListarInactivos
		With Encryption
	As
		Begin
			Set NoCount On
			-- Selecciona todos los registros de stock de la tabla que están inactivos
			Select
				StockCodigo,
				StockCantidadActual,
				StockProductoCodigo,
				StockEstado
			From Inventario.Stock
			Where StockEstado = 'I'
		End
	Go

	-- Buscar Stock por Código de Producto (más común para esta tabla)
	Create Or Alter Procedure Inventario.spStockBuscarPorProducto
		(
		@StockProductoCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Selecciona el registro de stock para un producto específico
			Select
				StockCodigo,
				StockCantidadActual,
				StockProductoCodigo,
				StockEstado
			From Inventario.Stock
			Where StockProductoCodigo = @StockProductoCodigo
		End
	Go	

	-- Recuperar (activar) un registro de Stock
	Create Or Alter Procedure Inventario.spStockRecuperar
		(
		@StockCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
			-- Cambia el estado de un registro de stock a 'A' (Activo)
			Update Inventario.Stock
				Set StockEstado = 'A'
				Where StockCodigo = @StockCodigo
		End
	Go
	
	--========================================
	--  PROCEDURE   VENTA
	--========================================
	Create Or Alter Procedure Venta.SpVentaInsertar
		(
		@VentaCodigo nchar(7),
		@VentaTotal numeric(19,2),
		@VentaTipoPago nvarchar(15),
		@VentaEstadoPago nvarchar(15),
		@VentaClienteCodigo nchar(7),
		@VentaUsuarioCodigo nchar(7)
		-- VentaFecha tiene un valor DEFAULT GetDate(), no es necesario pasarlo
		)
	With Encryption
	As
		Begin
			Set NoCount On

			Insert Into Venta.Venta (
				VentaCodigo,
				VentaTotal,
				VentaTipoPago,
				VentaEstadoPago,
				VentaClienteCodigo,
				VentaUsuarioCodigo
			)
			Values (
				@VentaCodigo,
				@VentaTotal,
				@VentaTipoPago,
				@VentaEstadoPago,
				@VentaClienteCodigo,
				@VentaUsuarioCodigo
			)
		End
	Go

	Create Or Alter Procedure Venta.spVentaListar		
		With Encryption
	As
		Begin
			Set NoCount On
				Select * from Venta.Venta;
		End
	Go

	--Eliminar una Venta si no se registran productos
	Create Or Alter Procedure Venta.spVentaEliminar
		(
		@VentaCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
				Delete  From Venta.Venta Where VentaCodigo = @VentaCodigo
		End
	Go

	--Listar todas las ventas que se le hizo a un cliente en especifico
	Create Or Alter Procedure Venta.spVentaListarComprasCliente		
		(
		@ClienteCodigo nchar(7)
		)
		With Encryption
	As
		Begin
			Set NoCount On
				Select 
				V.VentaCodigo,
				V.VentaTotal,
				V.VentaFecha,
				V.VentaTipoPago,
				V.VentaEstadoPago				
				From Venta.Venta As V
				Join Seguridad.Cliente As C On V.VentaClienteCodigo = C.ClienteCodigo
				where C.ClienteCodigo = @ClienteCodigo and V.VentaTipoPago='Credito' and V.VentaEstadoPago='Pendiente'
		End
	Go

	--para consulta cliente en venta
	Create Or Alter Procedure Venta.spVentaConsultarCliente
		(
		@ClienteNumeroDocumento nvarchar(12)
		)
		With Encryption
	As
		Begin
			Set NoCount On
				Select 
				C.ClienteCodigo,
				C.NombreCompleto, 
				C.ClienteNumeroDocumento, 
				C.ClienteNumeroTelefono,
				C.ClienteDireccion,
				CC.CuentaCreditoLimite,
				CC.CuentaCreditoSaldoDisponible			
				From Seguridad.Cliente As C
				Join Venta.CuentaCredito As CC On C.ClienteCodigo = CC.CuentaCreditoClienteCodigo
				Where C.ClienteNumeroDocumento = @ClienteNumeroDocumento And C.ClienteEstado = 'A' And CC.CuentaCreditoSaldoDisponible >=0 And CC.CuentaCreditoEstado= 'A'
		End
	Go
	
	--Listar un historial de todas la ventas
	Create Or Alter Procedure Venta.spVentaHistorialCompleto
		With Encryption
	As
		Begin
			Set NoCount On
				Select
				V.VentaCodigo,
				V.VentaFecha,
				V.VentaTotal,
				V.VentaTipoPago,
				V.VentaEstadoPago,
				U.UsuarioCodigo,
				U.UsuarioNombre
				From Venta.Venta As V
				Join Seguridad.Usuario As U On V.VentaUsuarioCodigo = U.UsuarioCodigo  
		End
	Go



	--========================================
	--  PROCEDURE   STOCK MOVIMIENTO
	--========================================
	Create Or Alter Procedure Inventario.SpStockMovimientoInsertar
		(
		@StockMovimientoProductoCodigo nchar(7),
		@StockMovimientoTipo char(1),
		@StockMovimientoCantidad numeric(19,2),
		@StockMovimientoMotivo nvarchar(20)
		-- StockMovimientoFecha tiene un valor DEFAULT GetDate(), no es necesario pasarlo
		)
	With Encryption
	As
		Begin
			Set NoCount On

			Insert Into Inventario.StockMovimiento (
				StockMovimientoProductoCodigo,
				StockMovimientoTipo,
				StockMovimientoCantidad,
				StockMovimientoMotivo
			)
			Values (
				@StockMovimientoProductoCodigo,
				@StockMovimientoTipo,
				@StockMovimientoCantidad,
				@StockMovimientoMotivo
			)
		End
	Go

	--========================================
	--  PROCEDURE   DETALLE VENTA
	--========================================
	Create Or Alter Procedure Venta.SpDetalleVentaInsertar
		(		
		@DetalleVentaCantidad numeric(9,2),
		@DetalleVentaPrecioUnitario numeric(19,2),
		@DetalleVentaSubTotal numeric(9,2),
		@DetalleVentaVentaCodigo nchar(7),
		@DetalleVentaProductoCodigo nchar(7)
		)
	With Encryption
	As
		Begin
			Set NoCount On

			Insert Into Venta.DetalleVenta (				
				DetalleVentaCantidad,
				DetalleVentaPrecioUnitario,
				DetalleVentaSubTotal,
				DetalleVentaVentaCodigo,
				DetalleVentaProductoCodigo
			)
			Values (				
				@DetalleVentaCantidad,
				@DetalleVentaPrecioUnitario,
				@DetalleVentaSubTotal,
				@DetalleVentaVentaCodigo,
				@DetalleVentaProductoCodigo
			)

			exec Inventario.SpStockMovimientoInsertar
			@StockMovimientoProductoCodigo = @DetalleVentaProductoCodigo,
			@StockMovimientoTipo = 'S',
			@StockMovimientoCantidad = @DetalleVentaCantidad,
			@StockMovimientoMotivo = 'Venta'

		End
	Go

	

	--========================================
	--  PROCEDURE   COMPRA
	--========================================
	Create Or Alter Procedure Inventario.SpCompraInsertar
		(
		@CompraCodigo nchar(7),
		@CompraTotal numeric(19,2),
		@CompraProveedorCodigo nchar(7),
		@CompraUsuarioCodigo nchar(7)		
		-- CompraFecha tiene un valor DEFAULT GetDate(), no es necesario pasarlo
		)
	With Encryption
	As
		Begin
			Set NoCount On

			Insert Into Inventario.Compra (
				CompraCodigo,
				CompraTotal,
				CompraProveedorCodigo,
				CompraUsuarioCodigo				
			)
			Values (
				@CompraCodigo,
				@CompraTotal,
				@CompraProveedorCodigo,
				@CompraUsuarioCodigo				
			)
		End
	Go

	--Obtener el ultimo codigo de compra
	Create Or Alter Procedure Inventario.SpCompraUltimoCodigo
		With Encryption
	As 
		Begin
			Set NoCount On
			 Select Top 1 CompraCodigo From Inventario.Compra Order By CompraCodigo Desc
		End
	Go

	--========================================
	--  PROCEDURE   DETALLE COMPRA
	--========================================
	Create Or Alter Procedure Inventario.SpDetalleCompraInsertar
		(
		@DetalleCompraCodigo nchar(7),
		@DetalleCompraCantidad numeric(9,2),
		@DetalleCompraPrecioUnitario numeric(19,2),
		@DetalleCompraCompraCodigo nchar(7),
		@DetalleCompraProductoCodigo nchar(7)
		-- DetalleCompraSubTotal es calculado automáticamente
		)
	With Encryption
	As
		Begin
			Set NoCount On

			Insert Into Inventario.DetalleCompra (
				DetalleCompraCodigo,
				DetalleCompraCantidad,
				DetalleCompraPrecioUnitario,
				DetalleCompraCompraCodigo,
				DetalleCompraProductoCodigo
			)
			Values (
				@DetalleCompraCodigo,
				@DetalleCompraCantidad,
				@DetalleCompraPrecioUnitario,
				@DetalleCompraCompraCodigo,
				@DetalleCompraProductoCodigo
			)
			exec Inventario.SpStockMovimientoInsertar
			@StockMovimientoProductoCodigo = @DetalleCompraProductoCodigo,
			@StockMovimientoTipo = 'E',
			@StockMovimientoCantidad = @DetalleCompraCantidad,
			@StockMovimientoMotivo = 'Compra'
		End
	Go



	--=========================================================================================================================
	--=========================================================================================================================
	--=========================================================================================================================
	--														TRIGGERS
	--=========================================================================================================================
	--=========================================================================================================================
	--=========================================================================================================================
	--Trigger para restar o sumar al stock al momento de registrar un movimiento de stock
	Create Or Alter Trigger Inventario.tgStockDisminuirAumentar
		On Inventario.StockMovimiento
		With Encryption
		For Insert
	As	
		Begin
				--Sumar al stock cuando  es de tipo E osea Entrada
				Update S
				Set S.StockCantidadActual = S.StockCantidadActual + I.StockMovimientoCantidad
				From Inventario.Stock As S
				Join Inserted As I On S.StockProductoCodigo = I.StockMovimientoProductoCodigo
				Where I.StockMovimientoTipo = 'E'
				--Restar al stock cuando es de tipo S osea Salida
				Update S
					Set S.StockCantidadActual = S.StockCantidadActual - I.StockMovimientoCantidad
					From Inventario.Stock As S
					Join Inserted As I On S.StockProductoCodigo = I.StockMovimientoProductoCodigo
					Where I.StockMovimientoTipo = 'S'
		End
	Go

	--Trigger para restar el saldo a la cuenta de credito si la venta fue a un cliente con cuenta
	Create Or Alter Trigger Venta.tgCuentaCreditoDisminuir
		On Venta.Venta
		With Encryption
		For Insert
	As 
		Begin
			--Disminuir el saldo disponible de la cuenta de credito
			Update CC
			Set CC.CuentaCreditoSaldoDisponible = CC.CuentaCreditoSaldoDisponible - I.VentaTotal
			From Venta.CuentaCredito As CC
			join Inserted As I On CC.CuentaCreditoClienteCodigo = I.VentaClienteCodigo
			Where I.VentaTipoPago = 'Credito' 
		End
	Go













	-- Use the BDTienda database
Use BDTienda
Go

-- Insert data into Seguridad.Empleado
-- EmpleadoTipoDocumento: 'Dni' or 'Pasaporte'
Insert Into Seguridad.Empleado (EmpleadoCodigo, EmpleadoNombre, EmpleadoApellidoPaterno, EmpleadoApellidoMaterno, EmpleadoFechaNacimiento, EmpleadoNumeroTelefono, EmpleadoCorreo, EmpleadoTipoDocumento, EmpleadoNumeroDocumento)
Values
('EMP0001', 'Juan', 'Perez', 'Gomez', '1985-05-10', '987654321', 'juan.perez@example.com', 'Dni', '12345678'),
('EMP0002', 'Maria', 'Lopez', 'Fernandez', '1990-11-20', '912345678', 'maria.lopez@example.com', 'Pasaporte', '71234567'),
('EMP0003', 'Carlos', 'Garcia', 'Martinez', '1988-03-15', '998877665', 'carlos.garcia@example.com', 'Dni', '87654321');
Go

-- Insert data into Seguridad.Rol
-- RolEstado: 'A' or 'I' (default 'A')
Insert Into Seguridad.Rol (RolCodigo, RolNombre, RolDescripcion)
Values
('ROL0001', 'Administrador', 'Gestiona todo el sistema'),
('ROL0002', 'Cajero', 'Registra ventas y atiende clientes'),
('ROL0003', 'Desarrollador', 'Opciones Avanzadas');
Go

-- Insert data into Seguridad.Usuario
-- UsuarioEstado: 'A' or 'I' (default 'A')
Insert Into Seguridad.Usuario (UsuarioCodigo, UsuarioNombre, UsuarioContraseña, UsuarioEmpleadoCodigo, UsuarioRolCodigo)
Values
('USU0001', 'admin', 'admin123', 'EMP0001', 'ROL0001'),
('USU0002', 'cajero', 'cajero123', 'EMP0002', 'ROL0002'),
('USU0003', 'desarrollador', 'desarrollador123', 'EMP0003', 'ROL0003');
Go

-- Insert data into Seguridad.Cliente
-- ClienteTipoDocumento: 'Dni' or 'Pasaporte'
-- ClienteEstado: 'A' or 'I' (default 'A')
Insert Into Seguridad.Cliente (ClienteCodigo, ClienteNombre, ClienteApellidoPaterno, ClienteApellidoMaterno, ClienteNumeroTelefono, ClienteFechaNacimiento, ClienteDireccion, ClienteTipoDocumento, ClienteNumeroDocumento)
Values
('CLI0000', 'Cliente', 'General', 'Default', '000000000', '2000-01-01', 'Direccion Desconocida', 'Dni', '00000000'), -- Default client for cash sales
('CLI0001', 'Ana', 'Ramirez', 'Soto', '932109876', '1992-07-25', 'Av. Siempre Viva 123', 'Dni', '23456789'),
('CLI0002', 'Luis', 'Castro', 'Vargas', '945678901', '1978-02-14', 'Calle Luna 456', 'Pasaporte', '98765435'),
('CLI0003', 'Alejandro', 'Escalante', 'Valdivieso', '925215344', '2005-10-31', 'Calle Luna 456', 'Dni', '73692726');

Go

---- Insert data into Venta.CuentaCredito
---- CuentaCreditoEstado: 'A' or 'I' (default 'A')
---- Note: CuentaCreditoSaldoDisponible is set to CuentaCreditoLimite on insert due to the trigger/logic
--EXEC Venta.spCuentaCreditoInsertar @CuentaCreditoCodigo = 'CCR0001', @CuentaCreditoLimite = 500.00, @CuentaCreditoClienteCodigo = 'CLI0001';
--EXEC Venta.spCuentaCreditoInsertar @CuentaCreditoCodigo = 'CCR0002', @CuentaCreditoLimite = 1000.00, @CuentaCreditoClienteCodigo = 'CLI0002';

-- Insert data into Inventario.Categoria
-- CategoriaEstado: 'A' or 'I' (default 'A')
Insert Into Inventario.Categoria (CategoriaCodigo, CategoriaTipo, CategoriaDescripcion)
Values
('CAT0001', 'Electrónica', 'Dispositivos electrónicos y accesorios'),
('CAT0002', 'Alimentos', 'Productos comestibles y bebidas'),
('CAT0003', 'Ropa', 'Prendas de vestir para todas las edades');
Go

-- Insert data into Inventario.Producto
-- ProductoEstado: 'A' or 'I' (default 'A')
Insert Into Inventario.Producto (ProductoCodigo, ProductoNombre, ProductoPrecioUnitario, ProductoDescripcion, ProductoCategoriaCodigo)
Values
('PRO0001', 'Laptop', 1200.00, 'Laptop de alto rendimiento', 'CAT0001'),
('PRO0002', 'Arroz 5kg', 15.50, 'Arroz blanco de primera calidad', 'CAT0002'),
('PRO0003', 'Camiseta Algodon', 25.00, 'Camiseta 100% algodón, talla M', 'CAT0003'),
('PRO0004', 'Audifonos Bluetooth', 75.00, 'Audifonos inalambricos con cancelacion de ruido', 'CAT0001');
Go

-- Insert data into Inventario.Stock
-- StockEstado: 'A' or 'I' (default 'A')
Insert Into Inventario.Stock (StockCodigo, StockCantidadActual, StockProductoCodigo)
Values
('STO0001', 50.00, 'PRO0001'),
('STO0002', 200.00, 'PRO0002'),
('STO0003', 100.00, 'PRO0003'),
('STO0004', 30.00, 'PRO0004');
Go

-- Insert data into Seguridad.Proveedor
Insert Into Seguridad.Proveedor (ProveedorCodigo, ProveedorRazonSocial, ProveedorDireccion, ProveedorTelefono)
Values
('PROV001', 'Tech Solutions SAC', 'Av. Innovacion 100', '900111222'),
('PROV002', 'Alimentos del Campo SA', 'Jr. La Huerta 500', '900333444');
Go

---- Insert data into Inventario.Compra (initial state 'R' - Registrada)
---- CompraEstado: 'R' (registrada), 'C' (confirmada), 'A' (anulada)
--Insert Into Inventario.Compra (CompraCodigo, CompraTotal, CompraProveedorCodigo, CompraUsuarioCodigo, CompraEstado)
--Values
--('COM0001', 10000.00, 'PROV001', 'USU0003', 'R'),
--('COM0002', 3000.00, 'PROV002', 'USU0003', 'R');
--Go

---- Insert data into Inventario.DetalleCompra
---- DetalleCompraSubTotal is an computed column
--Insert Into Inventario.DetalleCompra (DetalleCompraCodigo, DetalleCompraCantidad, DetalleCompraPrecioUnitario, DetalleCompraCompraCodigo, DetalleCompraProductoCodigo)
--Values
--('DCO0001', 5.00, 2000.00, 'COM0001', 'PRO0001'),
--('DCO0002', 100.00, 15.00, 'COM0002', 'PRO0002');
--Go

---- Insert data into Venta.Venta (example cash and credit sales)
---- VentaTipoPago: 'Contado' or 'Credito'
---- VentaEstadoPago: 'Pendiente' or 'Pagado'
--Insert Into Venta.Venta (VentaCodigo, VentaTotal, VentaTipoPago, VentaEstadoPago, VentaClienteCodigo, VentaUsuarioCodigo)
--Values
--('VEN0001', 1200.00, 'Contado', 'Pagado', 'CLI0000', 'USU0002'),
--('VEN0002', 50.00, 'Credito', 'Pendiente', 'CLI0001', 'USU0002'), -- Sale to CLI0001 on credit
--('VEN0003', 75.00, 'Contado', 'Pagado', 'CLI0000', 'USU0002');
--Go

---- Insert data into Venta.DetalleVenta
---- DetalleVentaSubTotal is passed explicitly in your procedure, even if it's a computed column in the table definition.
---- The trigger Inventario.tgStockDisminuirAumentar will fire after these inserts.
--Insert Into Venta.DetalleVenta (DetalleVentaCantidad, DetalleVentaPrecioUnitario, DetalleVentaSubTotal, DetalleVentaVentaCodigo, DetalleVentaProductoCodigo)
--Values
--(1.00, 1200.00, 1200.00, 'VEN0001', 'PRO0001'), -- 1 Laptop for VEN0001
--(2.00, 25.00, 50.00, 'VEN0002', 'PRO0003'),    -- 2 Camisetas for VEN0002 (credit sale)
--(1.00, 75.00, 75.00, 'VEN0003', 'PRO0004');    -- 1 Audifonos for VEN0003
--Go

-- Example of a credit payment for VEN0002
-- CreditoPagoMetodoPago: 'Yape' or 'Efectivo'
-- Note: The spCreditoPagoInsertar procedure handles updating CuentaCreditoSaldoDisponible and VentaEstadoPago
-- Execute Venta.spCreditoPagoInsertar after Venta.DetalleVenta inserts to reflect the payment.
-- Exec Venta.spCreditoPagoInsertar
-- @CreditoPagoMonto = 50.00,
-- @CreditoPagoMetodoPago = 'Efectivo',
-- @CreditoPagoObservacion = 'Pago completo de venta a crédito',
-- @CreditoPagoVentaCodigo = 'VEN0002';
-- Go

-- Example of an inventory movement for a purchase (type 'E' for entry/purchase)
-- This would typically be inserted when a 'Compra' transitions to 'C' (confirmed)
-- Exec Inventario.SpStockMovimientoInsertar
-- @StockMovimientoProductoCodigo = 'PRO0001',
-- @StockMovimientoTipo = 'E',
-- @StockMovimientoCantidad = 5.00,
-- @StockMovimientoMotivo = 'Compra';
-- Go