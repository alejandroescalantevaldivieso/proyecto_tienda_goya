<?php

$ServerName = "ALEJANDRO\SQLEXPRESS";
$Parametros = array(
    "Database" => "BDTienda",
    "UID" => "sa",
    "PWD" => "123",
    "CharacterSet" => "UTF-8"
);
$cn = sqlsrv_connect($ServerName, $Parametros);