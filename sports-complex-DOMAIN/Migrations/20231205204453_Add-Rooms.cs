using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace sports_complex_DOMAIN.Migrations
{
    /// <inheritdoc />
    public partial class AddRooms : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "RoomId",
                table: "ReservedActivities",
                type: "INTEGER",
                nullable: true);

            migrationBuilder.CreateTable(
                name: "Activities",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Name = table.Column<string>(type: "TEXT", nullable: false),
                    RecommendedClients = table.Column<int>(type: "INTEGER", nullable: false),
                    Description = table.Column<string>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Activities", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Rooms",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Name = table.Column<string>(type: "TEXT", nullable: false),
                    PictureUrl = table.Column<string>(type: "TEXT", nullable: false),
                    Address = table.Column<string>(type: "TEXT", nullable: false),
                    MaxClients = table.Column<int>(type: "INTEGER", nullable: false),
                    PersonPrice = table.Column<double>(type: "REAL", nullable: false),
                    Availability = table.Column<bool>(type: "INTEGER", nullable: false),
                    Description = table.Column<string>(type: "TEXT", nullable: false),
                    AdDisabled = table.Column<bool>(type: "INTEGER", nullable: false),
                    ForAdults = table.Column<bool>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Rooms", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "RoomActivities",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Active = table.Column<string>(type: "TEXT", nullable: false),
                    Trainer = table.Column<bool>(type: "INTEGER", nullable: false),
                    ProvidedEquipment = table.Column<string>(type: "TEXT", nullable: false),
                    Description = table.Column<string>(type: "TEXT", nullable: false),
                    ActivityId = table.Column<int>(type: "INTEGER", nullable: false),
                    RoomId = table.Column<int>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_RoomActivities", x => x.Id);
                    table.ForeignKey(
                        name: "FK_RoomActivities_Activities_ActivityId",
                        column: x => x.ActivityId,
                        principalTable: "Activities",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_RoomActivities_Rooms_RoomId",
                        column: x => x.RoomId,
                        principalTable: "Rooms",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "RoomReports",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Busyness = table.Column<int>(type: "INTEGER", nullable: false),
                    Selectability = table.Column<int>(type: "INTEGER", nullable: false),
                    StartDate = table.Column<DateTime>(type: "TEXT", nullable: false),
                    EndDate = table.Column<DateTime>(type: "TEXT", nullable: false),
                    AverageReview = table.Column<double>(type: "REAL", nullable: false),
                    RoomId = table.Column<int>(type: "INTEGER", nullable: false),
                    ActivityId = table.Column<int>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_RoomReports", x => x.Id);
                    table.ForeignKey(
                        name: "FK_RoomReports_Activities_ActivityId",
                        column: x => x.ActivityId,
                        principalTable: "Activities",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_RoomReports_Rooms_RoomId",
                        column: x => x.RoomId,
                        principalTable: "Rooms",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "ConcurrencyStamp", "DateBirth", "SecurityStamp" },
                values: new object[] { "98ef70e5-209f-49c0-8c4c-7cd2d051cb5a", new DateTime(1993, 12, 12, 0, 0, 0, 0, DateTimeKind.Local), "51db9ef4-41f5-4db3-b24c-7f5aadc6e957" });

            migrationBuilder.CreateIndex(
                name: "IX_ReservedActivities_RoomId",
                table: "ReservedActivities",
                column: "RoomId");

            migrationBuilder.CreateIndex(
                name: "IX_RoomActivities_ActivityId",
                table: "RoomActivities",
                column: "ActivityId");

            migrationBuilder.CreateIndex(
                name: "IX_RoomActivities_RoomId",
                table: "RoomActivities",
                column: "RoomId");

            migrationBuilder.CreateIndex(
                name: "IX_RoomReports_ActivityId",
                table: "RoomReports",
                column: "ActivityId");

            migrationBuilder.CreateIndex(
                name: "IX_RoomReports_RoomId",
                table: "RoomReports",
                column: "RoomId");

            migrationBuilder.AddForeignKey(
                name: "FK_ReservedActivities_Rooms_RoomId",
                table: "ReservedActivities",
                column: "RoomId",
                principalTable: "Rooms",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_ReservedActivities_Rooms_RoomId",
                table: "ReservedActivities");

            migrationBuilder.DropTable(
                name: "RoomActivities");

            migrationBuilder.DropTable(
                name: "RoomReports");

            migrationBuilder.DropTable(
                name: "Activities");

            migrationBuilder.DropTable(
                name: "Rooms");

            migrationBuilder.DropIndex(
                name: "IX_ReservedActivities_RoomId",
                table: "ReservedActivities");

            migrationBuilder.DropColumn(
                name: "RoomId",
                table: "ReservedActivities");

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "ConcurrencyStamp", "DateBirth", "SecurityStamp" },
                values: new object[] { "c5876274-8295-4fff-8246-a46dd106eea9", new DateTime(1993, 12, 10, 0, 0, 0, 0, DateTimeKind.Local), "bf9d1f79-dd80-4e01-bbf2-40748f5791c7" });
        }
    }
}
