using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace sports_complex_DOMAIN.Migrations
{
    /// <inheritdoc />
    public partial class AddReviewRoomConstraint : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Reviews_Clients_UserId",
                table: "Reviews");

            migrationBuilder.DropForeignKey(
                name: "FK_Reviews_Reservations_ReservationId",
                table: "Reviews");

            migrationBuilder.DropIndex(
                name: "IX_Reviews_ReservationId",
                table: "Reviews");

            migrationBuilder.DropIndex(
                name: "IX_Reviews_UserId",
                table: "Reviews");

            migrationBuilder.RenameColumn(
                name: "score",
                table: "Reviews",
                newName: "Score");

            migrationBuilder.RenameColumn(
                name: "name",
                table: "Reviews",
                newName: "Name");

            migrationBuilder.RenameColumn(
                name: "date",
                table: "Reviews",
                newName: "Date");

            migrationBuilder.RenameColumn(
                name: "comment",
                table: "Reviews",
                newName: "Comment");

            migrationBuilder.RenameColumn(
                name: "id",
                table: "Reviews",
                newName: "Id");

            migrationBuilder.RenameColumn(
                name: "ReservationId",
                table: "Reviews",
                newName: "RoomId");

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "ConcurrencyStamp", "DateBirth", "SecurityStamp" },
                values: new object[] { "b93ca1b4-044b-4f83-a49d-bf0d73d66e52", new DateTime(1993, 12, 20, 0, 0, 0, 0, DateTimeKind.Local), "875ad9f1-dd48-4a81-9b7b-2c26366e2af7" });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Score",
                table: "Reviews",
                newName: "score");

            migrationBuilder.RenameColumn(
                name: "Name",
                table: "Reviews",
                newName: "name");

            migrationBuilder.RenameColumn(
                name: "Date",
                table: "Reviews",
                newName: "date");

            migrationBuilder.RenameColumn(
                name: "Comment",
                table: "Reviews",
                newName: "comment");

            migrationBuilder.RenameColumn(
                name: "Id",
                table: "Reviews",
                newName: "id");

            migrationBuilder.RenameColumn(
                name: "RoomId",
                table: "Reviews",
                newName: "ReservationId");

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "ConcurrencyStamp", "DateBirth", "SecurityStamp" },
                values: new object[] { "3a83dc89-c8bf-4feb-9694-03ea2c94dc42", new DateTime(1993, 12, 17, 0, 0, 0, 0, DateTimeKind.Local), "4bf5cd5a-29b4-418c-bbe8-9f78167ef933" });

            migrationBuilder.CreateIndex(
                name: "IX_Reviews_ReservationId",
                table: "Reviews",
                column: "ReservationId");

            migrationBuilder.CreateIndex(
                name: "IX_Reviews_UserId",
                table: "Reviews",
                column: "UserId");

            migrationBuilder.AddForeignKey(
                name: "FK_Reviews_Clients_UserId",
                table: "Reviews",
                column: "UserId",
                principalTable: "Clients",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Reviews_Reservations_ReservationId",
                table: "Reviews",
                column: "ReservationId",
                principalTable: "Reservations",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
